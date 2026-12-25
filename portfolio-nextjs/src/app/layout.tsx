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
  metadataBase: new URL("https://buitrunghieu-portfolio.vercel.app"),
  title: "Bui Trung Hieu | Full-stack Developer, Frontend-focused",
  description:
    "Full-stack developer with 2 years of professional frontend experience in Vue 3 and Nuxt 3, building personal projects end to end with NestJS. Projects, experience and skills.",
  keywords: [
    "Full-stack Developer",
    "Frontend Developer",
    "React",
    "Next.js",
    "Vue.js",
    "Nuxt",
    "NestJS",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Bui Trung Hieu" }],
  openGraph: {
    title: "Bui Trung Hieu | Full-stack Developer, Frontend-focused",
    description:
      "Full-stack developer with 2 years of professional frontend experience in Vue 3 and Nuxt 3, building personal projects end to end with NestJS.",
    type: "website",
  },
};

// Runs before first paint. `js` allows layouts that need script to be usable. The intro plays once
// per session, in CSS; any input skips it, and the timeout frees the page if it never ends.
const INTRO = `(function(){
var c=document.documentElement.classList;c.add("js");
try{
if(location.hash||sessionStorage.getItem("intro-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
sessionStorage.setItem("intro-seen","1");
}catch(e){return}
c.add("loading");
var inputs=["pointerdown","keydown","wheel","touchmove"];
function done(){c.remove("loading");clearTimeout(timer);removeEventListener("animationend",ended);inputs.forEach(function(n){removeEventListener(n,done)})}
function ended(e){if(e.animationName==="intro-fill")done()}
var timer=setTimeout(done,4000);
addEventListener("animationend",ended);
inputs.forEach(function(n){addEventListener(n,done,{passive:true})});
})()`;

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
        <script dangerouslySetInnerHTML={{ __html: INTRO }} />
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
