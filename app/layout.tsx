import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/Lang";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const description = "Software engineering case studies: an AI educational content pipeline integrated into QiMeta, a document-based AI assistant prototype, backend performance work, and a solo Android app. Carnegie Mellon University, Statistics & Machine Learning.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Jaeyoung (Jae) Park | Software Engineering Portfolio",
  description,
  openGraph: { title: "Jaeyoung (Jae) Park | Software Engineering Portfolio", description, type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0b1b33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow">Skip to content</a>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
