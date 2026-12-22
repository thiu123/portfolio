import type React from "react";
import type { Metadata } from "next";
import { Hanken_Grotesk, Wix_Madefor_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";

// Both faces draw Vietnamese diacritics natively, which the VI version needs.
const display = Wix_Madefor_Display({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-madefor",
});

const body = Hanken_Grotesk({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-pied-beta-32.vercel.app"),
  title: "Bui Trung Hieu | Frontend Developer",
  description:
    "Frontend developer with 2 years in Vue 3 and Nuxt 3, growing into full-stack with NestJS. Projects, experience and skills.",
  keywords: [
    "Frontend Developer",
    "React",
    "Next.js",
    "Vue.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Bui Trung Hieu" }],
  openGraph: {
    title: "Bui Trung Hieu | Frontend Developer",
    description:
      "Frontend developer with 2 years in Vue 3 and Nuxt 3, growing into full-stack with NestJS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
            <Toaster position="bottom-center" />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
