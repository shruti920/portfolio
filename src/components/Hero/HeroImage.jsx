"use client";

import Image from "next/image";
import { Reveal, Floating } from "@/components/animations";

export default function HeroImage() {
  return (
    <Reveal delay={0.5}>
      <div className="relative flex items-center justify-center">

        <Floating duration={8}>
          <div className="absolute left-0 top-12 h-10 w-10 rotate-6 rounded bg-blue" />
        </Floating>

        <Floating duration={6}>
          <div className="absolute right-8 top-32 h-6 w-6 -rotate-12 rounded bg-yellow" />
        </Floating>

        <Floating duration={9}>
          <div className="absolute bottom-16 left-12 h-8 w-8 rotate-12 rounded bg-red" />
        </Floating>

        <div className="absolute h-[450px] w-[450px] rounded-full bg-blue/10 blur-3xl" />

        <Image
          src="/images/profile/shruti.png"
          alt="Shruti Gupta"
          width={650}
          height={900}
          priority
          className="relative z-10 h-[80vh] w-auto object-contain grayscale"
        />
      </div>
    </Reveal>
  );
}