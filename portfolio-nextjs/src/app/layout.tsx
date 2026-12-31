import type React from "react";
import type { Metadata } from "next";
import { Be_Vietnam_Pro, Grenze, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { OWNER_NAME, SITE_URL } from "@/lib/site";

const display = Grenze({ subsets: ["latin", "vietnamese"], weight: ["500", "600"], display: "swap", variable: "--font-grenze" });
const body = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], display: "swap", variable: "--font-be" });
const mono = Red_Hat_Mono({ subsets: ["latin"], display: "swap", variable: "--font-red-mono" });

const title = `${OWNER_NAME} | Frontend Developer`;
const description = "Frontend developer in Ho Chi Minh City. I build web products from the interface to the API, with TypeScript, React, Vue and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: ["Frontend Developer", "Full-stack Developer", "TypeScript", "React", "Next.js", "Vue.js", "Nuxt", "Node.js", "NestJS", "Portfolio"],
  authors: [{ name: OWNER_NAME }],
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        {children}
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
