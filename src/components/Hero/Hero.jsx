"use client";

import { Container } from "@/components/ui";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import ScrollIndicator from "./ScrollIndicator";
import BackgroundGrid from "@/components/ui/BackgroundGrid";
import Reveal from "@/components/animations/Reveal";

export default function Hero() {
  return (
    <Reveal y={-80} duration={1.2}>
    <section className="relative min-h-screen overflow-hidden bg-paper">
      <BackgroundGrid />
      <Container className="grid min-h-screen items-center gap-12 pt-24 lg:grid-cols-2">

        <HeroContent />

        <HeroImage />

      </Container>

      <ScrollIndicator />
    </section>
    </Reveal>
  );
}