"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionOn, whenReady } from "./ready";

gsap.registerPlugin(ScrollTrigger);

// Children rise and fade in, one after another, when the block scrolls into view.
export default function Reveal({ as: Tag = "div", className = "", children, y = 40, stagger = 0.08, delay = 0, trigger = "scroll", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!motionOn()) return;
    const items = Array.from(el.children);
    gsap.set(items, { y, opacity: 0 });
    const play = () =>
      gsap.to(items, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger, delay, clearProps: "transform" });
    let off = () => {};
    let st;
    if (trigger === "scroll") {
      st = ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => (off = whenReady(play)) });
    } else {
      off = whenReady(play);
    }
    return () => {
      st?.kill();
      off();
    };
  }, [y, stagger, delay, trigger]);

  return (
    <Tag ref={ref} data-reveal className={className} {...rest}>
      {children}
    </Tag>
  );
}
