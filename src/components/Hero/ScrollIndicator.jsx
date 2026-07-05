import { ChevronDown } from "lucide-react";

export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">

      <span className="text-xs uppercase tracking-[0.3em] text-muted">
        Scroll
      </span>

      <ChevronDown className="animate-bounce" />

    </div>
  );
}