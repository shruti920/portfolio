import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/Cursor/Cursor";
import ScrollProgress from "@/components/ui/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Shruti Gupta",
    template: "%s | Shruti Gupta",
  },
  description:
    "Designer, Full Stack Developer, and AI Explorer building modern digital experiences.",

  keywords: [
    "Shruti Gupta",
    "Portfolio",
    "Full Stack Developer",
    "Frontend Developer",
    "UI/UX Designer",
    "AI Engineer",
    "Machine Learning",
    "Next.js",
    "React",
  ],

  authors: [
    {
      name: "Shruti Gupta",
    },
  ],

  creator: "Shruti Gupta",

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <SmoothScroll>
      <html lang="en">
        <body
          className={`${inter.variable} ${spaceGrotesk.variable} bg-paper text-ink antialiased`}
        >
          <Cursor />
          <ScrollProgress className="fixed left-0 top-0 z-[9999] h-[4px] w-full origin-left bg-gradient-to-r from-red via-yellow to-blue" />
          {children}
        </body>
      </html>
    </SmoothScroll>
  );
}