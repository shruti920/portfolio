"use client";

import { CheckCircle2 } from "lucide-react";

export default function Availability({ items }) {
  return (
    <div>
      <h3 className="mb-8 text-sm font-black uppercase tracking-[0.35em] text-blue">
        Currently Available For
      </h3>

      <div className="space-y-5">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-4"
          >
            <CheckCircle2 className="text-green-600" size={20} />

            <span className="text-lg">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}