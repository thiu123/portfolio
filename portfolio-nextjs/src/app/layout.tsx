import type React from "react";
import type { Metadata } from "next";
import { Hanken_Grotesk, Wix_Madefor_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LanguageProvider } from "@/components/providers/language-provider";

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
    "Frontend Developer building responsive, SEO-friendly web apps with Vue 3, Nuxt 3, React and Next.js. Projects, experience and skills.",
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
      "Frontend Developer specializing in React, Next.js, Vue.js, and modern web technologies.",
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
            {children}
            <Toaster position="bottom-center" />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
