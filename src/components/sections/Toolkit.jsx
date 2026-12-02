"use client";

import { useState } from "react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import Halftone from "@/components/motion/Halftone";
import ToolPit from "@/components/toolkit/ToolPit";
import SplitText from "@/components/motion/SplitText";
import { categories, tools } from "@/data/toolkit";

export default function Toolkit() {
  const [cat, setCat] = useState(null);
  const [hovered, setHovered] = useState(null);

  return (
    <section id="toolkit" data-nav="toolkit" data-theme="light" className="bg-paper" aria-labelledby="toolkit-title">
      <Halftone from="night" to="paper" />
      <Container className="grid grid-cols-1 gap-12 py-24 md:grid-cols-12 md:gap-8 md:py-32">
        <div className="md:col-span-5">
          <Eyebrow className="text-mute">Toolkit</Eyebrow>
          <SplitText
            id="toolkit-title"
            text="Tools I've shipped with."
            className="mt-4 text-39 font-bold tracking-[-0.03em] md:text-61"
          />
          <p className="measure mt-4 text-16 text-mute">
            Only what is in my projects&apos; code. Hover a tool to see where I used it. Drag them around if you like.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(cat === c.id ? null : c.id)}
                className={`h-12 rounded-full border px-4 font-mono text-12 uppercase tracking-wider transition-colors ${
                  cat === c.id ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[104px] rounded-[16px] border border-line p-4" aria-live="polite">
            {hovered ? (
              <>
                <p className="text-20 font-semibold">{hovered.name}</p>
                <p className="mt-1 font-mono text-12 uppercase tracking-wider text-mute">Used in</p>
                <p className="mt-1 text-16">{hovered.usedIn.join(" · ")}</p>
              </>
            ) : (
              <p className="text-16 text-mute">Hover or focus a tool.</p>
            )}
          </div>
        </div>

        <div className="md:col-span-7">
          <ToolPit tools={tools} focusCat={cat} onHover={setHovered} />
        </div>
      </Container>
    </section>
  );
}
