import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Work from "@/components/sections/Work";
import MoreWork from "@/components/sections/MoreWork";
import Toolkit from "@/components/sections/Toolkit";
import Journey from "@/components/sections/Journey";
import Contact from "@/components/sections/Contact";
import Marquee from "@/components/motion/Marquee";
import WorldNav from "@/components/world/WorldNav";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Manifesto />
        <Marquee />
        <Work />
        <MoreWork />
        <Toolkit />
        <Journey />
        <Contact />
      </main>
      <WorldNav />
    </>
  );
}
