import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "../globals.css";
import Navbar from "@/components/NavBar";
import { ThemeProvider } from "@/components/ui/themeProvider";
import { Toaster } from "@/components/ui/toaster";
import { profile } from "@/lib/content";

const sans = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const title = `${profile.name}, ${profile.role}`;
const description =
  "Full-stack developer at Feeef. I build e-commerce platforms, offline-first apps and desktop software with Next.js, React, Node.js and Python.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  keywords: ["full-stack developer", "Next.js", "React", "Node.js", "Python", "Algeria", profile.name, profile.legalName],
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.site,
    siteName: profile.name,
    title,
    description,
    images: [{ url: "/about.jpg", width: 744, height: 988, alt: profile.name }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/about.jpg"] },
};

const footerLinks = [
  { name: "GitHub", href: profile.github },
  { name: "LinkedIn", href: profile.linkedin },
  { name: "Telegram", href: profile.telegram },
  { name: "Instagram", href: profile.instagram },
  { name: "Facebook", href: profile.facebook },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Toaster />

            <footer className="border-t">
              <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-mono font-semibold">{profile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {profile.role} · {profile.location}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {footerLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                  <li>
                    <Link href="/playground" className="text-muted-foreground transition-colors hover:text-primary">
                      Playground
                    </Link>
                  </li>
                </ul>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
