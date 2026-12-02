"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionOn, whenReady } from "./ready";

gsap.registerPlugin(ScrollTrigger);

// Letters rise out of a mask, word by word. "\n" in text forces a line break.
// trigger: "scroll" plays when it enters view, "ready" plays as soon as the page is uncovered.
export default function SplitText({
  text,
  as: Tag = "h2",
  className = "",
  trigger = "scroll",
  delay = 0,
  stagger = 0.025,
  id,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!motionOn()) return;
    const chars = el.querySelectorAll(".split-char");
    gsap.set(chars, { y: 0, yPercent: 115, rotate: 8, transformOrigin: "0% 100%" });
    const play = () =>
      gsap.to(chars, { yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger, delay });

    let off = () => {};
    let st;
    if (trigger === "scroll") {
      st = ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => (off = whenReady(play)),
      });
    } else {
      off = whenReady(play);
    }
    return () => {
      st?.kill();
      off();
    };
  }, [text, trigger, delay, stagger]);

  const lines = text.split("\n");
  return (
    <Tag ref={ref} id={id} className={className} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true" className={lines.length > 1 ? "block" : undefined}>
          {line.split(" ").map((word, wi, arr) => (
            <span key={wi}>
              <span className="split-mask">
                {Array.from(word).map((c, ci) => (
                  <span key={ci} className="split-char">
                    {c}
                  </span>
                ))}
              </span>
              {wi < arr.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
