import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

// Environment variables
const SECRET_KEY = process.env.RESEND_SECRET_KEY;
const TO_EMAIL = process.env.TO_EMAIL || "nouhbenzina@gmail.com";
const FROM_EMAIL = process.env.FROM_EMAIL || "onboarding@resend.dev";


// Input validation schema
const ContactSchema = z.object({
  email: z.string().email("Invalid email address"),
  subject: z
    .string()
    .min(3, "Subject is too short")
    .max(100, "Subject is too long"),
  message: z
    .string()
    .min(10, "Message is too short")
    .max(1000, "Message is too long"),
  name: z.string().min(2, "Name is too short").max(50, "Name is too long"),
});

// Rate limiting map
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_WINDOW = 3600000; // 1 hour in milliseconds
const MAX_REQUESTS = 5; // Maximum requests per hour

// Visitor input goes into HTML, so escape it.
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Email template function
const generateEmailHTML = (input: z.infer<typeof ContactSchema>) => {
  const [name, email, subject, message] = [input.name, input.email, input.subject, input.message].map(esc);
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { 
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      background-color: #f8f9fa;
      padding: 20px;
      border-radius: 5px;
      margin-bottom: 20px;
    }
    .content {
      background-color: #ffffff;
      padding: 20px;
      border-radius: 5px;
      border: 1px solid #e9ecef;
    }
    .footer {
      margin-top: 20px;
      font-size: 12px;
      color: #6c757d;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1 style="margin: 0; color: #0066cc;">New Contact Message</h1>
    <p style="margin: 10px 0 0;">From: ${name}</p>
  </div>
  
  <div class="content">
    <h2 style="color: #333; margin-top: 0;">Message Details</h2>
    <p><strong>Subject:</strong> ${subject}</p>
    <p><strong>Message:</strong></p>
    <p style="white-space: pre-wrap;">${message}</p>
    <p><strong>Contact Email:</strong> ${email}</p>
  </div>
  
  <div class="footer">
    <p>This message was sent via your portfolio contact form.</p>
    <p>Timestamp: ${new Date().toLocaleString()}</p>
  </div>
</body>
</html>
`;
};

// Check rate limit function
const checkRateLimit = (ip: string): boolean => {
  const now = Date.now();
  const userLimit = rateLimitMap.get(ip);

  if (!userLimit) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return true;
  }

  if (now - userLimit.timestamp > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return true;
  }

  if (userLimit.count >= MAX_REQUESTS) {
    return false;
  }

  userLimit.count += 1;
  rateLimitMap.set(ip, userLimit);
  return true;
};

// Clean rate limit map periodically
setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of rateLimitMap.entries()) {
    if (now - data.timestamp > RATE_LIMIT_WINDOW) {
      rateLimitMap.delete(ip);
    }
  }
}, RATE_LIMIT_WINDOW);

export const POST = async (req: NextRequest) => {
  try {
    // Get client IP
    const ip = req.headers.get("x-forwarded-for") || "unknown";

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          success: false,
          error: "Rate limit exceeded. Please try again later.",
        },
        { status: 429 }
      );
    }

    // Parse request body
    const data = await req.json();

    // Validate input
    const validatedData = ContactSchema.parse(data);

    // Generate HTML
    const html = generateEmailHTML(validatedData);

    if (!SECRET_KEY) {
      console.error("RESEND_SECRET_KEY is not set");
      return NextResponse.json({ success: false, error: "Email is not configured" }, { status: 500 });
    }

    // Send email
    const { error } = await new Resend(SECRET_KEY).emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      subject: `${validatedData.subject} - ${validatedData.name}`,
      html,
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email sending error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid input",
          details: error.issues,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to send email",
      },
      { status: 500 }
    );
  }
};

export const GET = async () => {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
};
