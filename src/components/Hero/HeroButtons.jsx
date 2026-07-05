"use client";

import heroData from "@/data/hero";
import { Button } from "@/components/ui";

export default function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-4">
      {heroData.buttons.map((button) => (
        <a
          key={button.label}
          href={button.href}
        >
          <Button variant={button.variant}>
            {button.label}
          </Button>
        </a>
      ))}
    </div>
  );
}