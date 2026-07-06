"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import AboutItem from "./AboutItem";
import aboutData from "./aboutData";
import Reveal from "@/components/animations/Reveal";

export default function About() {
  const [active, setActive] = useState(1);

  return (
    <Reveal y={80} duration={1.2}>
    <section
      id="about"
      className="py-32"
    >
      <Reveal y={80} duration={1.2} delay={0.2}>
      <Container>

        <p className="mb-3 uppercase tracking-[0.4em] text-blue text-sm">
          Beyond The Resume
        </p>

        <h2 className="mb-20 text-6xl font-black">
          WHO I AM
        </h2>

        {aboutData.map((item) => (
          <AboutItem
            key={item.id}
            item={item}
            active={active}
            setActive={setActive}
          />
        ))}

      </Container>
      </Reveal>
    </section>
    </Reveal>
  );
}