import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "../globals.css";
import { profile } from "@/lib/content";

const sans = IBM_Plex_Sans({ weight: ["400", "500", "600", "700"], subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: `CV | ${profile.name}`,
  description: `Resume of ${profile.legalName}, ${profile.role} at ${profile.company}.`,
};

// Always light: the CV is meant to be printed or saved as PDF.
export default function CvLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.className} bg-white text-slate-900`}>{children}</body>
    </html>
  );
}
