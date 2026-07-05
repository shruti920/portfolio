"use client";

import heroData from "@/data/hero";
import HeroButtons from "./HeroButtons";
import { Reveal } from "@/components/animations";

export default function HeroContent() {
  return (
    <div className="space-y-8">

      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-muted">
          {heroData.badge}
        </p>
      </Reveal>

      <Reveal delay={0.2}>
        <h1 className="font-display text-6xl font-black leading-[0.9] md:text-8xl xl:text-9xl">
          {heroData.title.first}
          <br />
          {heroData.title.last}
        </h1>
      </Reveal>

      <Reveal delay={0.4}>
        <p className="max-w-xl text-lg leading-8 text-muted">
          {heroData.description}
        </p>
      </Reveal>

      <Reveal delay={0.6}>
        <HeroButtons />
      </Reveal>

    </div>
  );
}