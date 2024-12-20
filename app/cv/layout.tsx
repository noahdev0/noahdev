import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "../globals.css";

import { cn } from "@/lib/utils";

import { ThemeProvider } from "@/components/ui/themeProvider";

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: {
    default: "Noahdev0 - Portfolio",
    template: "%s | Noahdev0",
  },
  description:
    "Welcome to my professional portfolio showcasing web development and creative technology projects",
  keywords: [
    "web development",
    "portfolio",
    "frontend",
    "developer",
    "Noah ben zia ",
  ],
  authors: [{ name: "Noah ben zia ", url: "https://noahdev0.me" }],
  creator: "Noah ben zia ",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://noahdev0.me",
    siteName: "Noahdev0 Portfolio",
    title: "Noahdev0 - Web Developer & Creative Technologist",
    description:
      "Welcome to my professional portfolio showcasing web development and creative technology projects",

    emails: ["nouhbenzina@gmail.com"],
    images: [
      {
        url: "/ZED.jpg",
        width: 1200,
        height: 630,
        alt: "Noahdev0 - Portfolio",
      },
      {
        url: "/ZED.jpg",
        width: 1200,
        height: 627,
        alt: "Noahdev0 - Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Noahdev0 - Web Developer & Creative Technologist",
    description:
      "Welcome to my professional portfolio showcasing web development and creative technology projects",
    images: ["/ZED.jpg"],
    creator: "@noahdev0",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("antialiased", roboto.variable)}>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased  ",
          roboto.className
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <div className="relative flex min-h-screen flex-col">
            <main className="flex-1">
              <div className="container mx-auto px-4 py-8">{children}</div>
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
