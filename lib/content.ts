// Single source for the home page and the /cv page.

export const profile = {
  name: "Noah Benzina",
  legalName: "Nouh Benzina",
  role: "Full-Stack Developer",
  company: "Feeef",
  location: "Blida, Algeria",
  email: "nouhbenzina@gmail.com",
  phone: "0783 37 05 24",
  phoneHref: "tel:+213783370524",
  site: "https://noahbenzina.vercel.app",
  github: "https://github.com/noahdev0",
  linkedin: "https://www.linkedin.com/in/nouh-ben-zina/",
  facebook: "https://www.facebook.com/nouh.benzina.39",
  instagram: "https://www.instagram.com/noahbenzina/",
  telegram: "https://t.me/noahdev0",
  summary:
    "Full-stack developer at Feeef, where I build the e-commerce platform Algerian merchants run their stores on. Outside Feeef I also build an offline-first Quran memorization app and a desktop app for installment sales. I care about the whole thing, from the database schema to the last pixel.",
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  href?: string;
  image?: { light: string; dark: string };
  year: string;
};

export const featured: Project[] = [
  {
    name: "Feeef",
    tagline: "E-commerce platform for cash-on-delivery merchants",
    description:
      "A Shopify-style platform built for the Algerian market: merchants build a storefront, take cash-on-delivery orders and ship them through local couriers from one dashboard.",
    highlights: [
      "Store builder, orders, inventory, shipping and finance in one product",
      "Courier integrations, delivery pricing and shipping labels",
    ],
    stack: ["AdonisJS", "PostgreSQL", "Redis", "Next.js", "React", "Docker"],
    href: "https://feeef.app",
    image: {
      light: "/images/projects/light-feeef.png",
      dark: "/images/projects/dark-feeef.png",
    },
    year: "2024 – now",
  },
  {
    name: "Wakar",
    tagline: "Quran memorization tracker for halaqat",
    description:
      "Teachers record each student's recitations and absences, even with no connection; students follow their memorization part by part on their phone.",
    highlights: [
      "Offline-first web app that syncs when the network comes back",
      "Flutter apps for teachers and students",
      "Arabic-first, right-to-left interface",
    ],
    stack: ["TypeScript", "PocketBase", "PWA", "Flutter", "Docker"],
    href: "https://wakar.app",
    year: "2026",
  },
  {
    name: "Taqsit",
    tagline: "Installment sales app for Algerian sellers",
    description:
      "A Windows app that lets shops sell on installments and keep track of every payment, with no late penalties, ever.",
    highlights: [
      "Arabic and French contracts generated as PDF",
      "Automatic daily backups and safe, all-or-nothing updates",
      "Offline license keys and optional SMS payment reminders",
    ],
    stack: ["Python", "Qt", "SQLite", "FastAPI", "PostgreSQL"],
    year: "2026",
  },
  {
    name: "ClinixDZ CRM",
    tagline: "WhatsApp CRM for a clinic",
    description:
      "Adapted the open-source wacrm into a shared WhatsApp inbox and sales pipeline for a clinic.",
    highlights: [
      "Mobile-first redesign of the inbox, contacts and pipeline",
      "Added Google Gemini as an AI provider",
      "Pipeline columns that load 20 cards at a time",
    ],
    stack: ["Next.js", "Supabase", "WhatsApp Cloud API", "Gemini"],
    year: "2026",
  },
];

export const earlier: Project[] = [
  {
    name: "EGSDZ",
    tagline: "E-learning platform for civil engineering students",
    description:
      "Video courses, quizzes and real-time features for engineering students.",
    highlights: [],
    stack: ["Next.js", "Express", "MongoDB", "Redis", "WebSockets"],
    href: "https://egsdz.vercel.app",
    image: {
      light: "/images/projects/light-egs.png",
      dark: "/images/projects/dark-egs.png",
    },
    year: "2024",
  },
  {
    name: "CSEN",
    tagline: "Website and content dashboard",
    description: "Public site and CMS with authentication for CSEN.",
    highlights: [],
    stack: ["Next.js", "NextAuth.js", "MongoDB", "Framer Motion"],
    image: {
      light: "/images/projects/csen.png",
      dark: "/images/projects/csen.png",
    },
    year: "2023",
  },
];

export const experience = [
  {
    role: "Full-Stack Developer",
    company: "Feeef",
    period: "Apr 2024 – Present",
    points: [
      "Build features across the platform's React and Next.js apps and its AdonisJS APIs",
      "Work with PostgreSQL, Redis and MongoDB across the platform's services",
      "Ship critical features under tight deadlines and keep the platform stable",
    ],
  },
  {
    role: "Next.js Developer",
    company: "Foorweb",
    period: "Jun 2023 – Apr 2024",
    points: [
      "Built client web applications with React and Next.js",
      "Wrote backends in Express and AdonisJS on MongoDB and PostgreSQL",
      "Cut page load times on client projects",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "CSEN",
    period: "2022 – 2023",
    points: [
      "Built and maintained the CSEN web app and its content dashboard",
    ],
  },
];

export const awards = [
  "Winner, Coding Master Hackathon (2nd Edition), 2022–2023",
  "Winner, HackFest Hackathon",
];

export const stack = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Rust", "Dart", "Go"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Astro", "Vite", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Redux Toolkit", "Zustand", "Framer Motion", "Three.js"],
  },
  { group: "Backend", items: ["Node.js", "AdonisJS", "Express", "Hono", "Socket.IO", "Axum (Rust)", "FastAPI", "Django", "Flask", "MCP servers"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "SQLite", "PocketBase", "Supabase", "Firebase", "Prisma", "Drizzle"] },
  { group: "Mobile & desktop", items: ["Flutter", "Electron", "Tauri", "Capacitor", "PWA", "Qt for Python"] },
  { group: "Ops & testing", items: ["Docker", "Dokploy", "Coolify", "Vercel", "GitHub Actions", "Playwright", "Vitest"] },
];
