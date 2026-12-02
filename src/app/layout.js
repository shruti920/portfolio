import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/motion/Cursor";
import Intro from "@/components/motion/Intro";
import RouteCurtain from "@/components/motion/RouteCurtain";
import site from "@/data/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const description =
  "Shruti Gupta builds products and gets them used. Full-stack developer at IIT Bhubaneswar: Quest to Crown, CollegeYaari, a hostel grievance portal for 3,000+ students, and Sieve.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Shruti Gupta", template: "%s · Shruti Gupta" },
  description,
  authors: [{ name: "Shruti Gupta" }],
  openGraph: {
    title: "Shruti Gupta",
    description,
    url: site.url,
    siteName: "Shruti Gupta",
    type: "website",
  },
  alternates: {
    types: { "text/plain": "/llms.txt", "text/markdown": "/resume.md" },
  },
};

export const viewport = {
  themeColor: "#f4f1ea",
};

// Runs before first paint. With motion allowed: marks <html> so entrance states apply, and plays
// the intro once per browser session (or whenever the URL has ?intro).
const introScript = `try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-motion','');if(/[?&]intro/.test(location.search)||!sessionStorage.getItem('sg-intro')){d.setAttribute('data-intro','')}}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Intro />
        <RouteCurtain />
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
