"use client";

import { useEffect, useRef } from "react";
import Matter from "matter-js";
import { useMedia } from "@/lib/useMedia";

// Logo pills fall into a box with real physics when the section scrolls into view. They can be dragged.
// Touch screens and reduced motion get a static, wrapped layout instead.
export default function ToolPit({ tools, focusCat, onHover }) {
  const box = useRef(null);
  const pills = useRef([]);
  const fine = useMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const physics = fine && !reduce;

  useEffect(() => {
    if (!physics) return;
    const el = box.current;
    const { Engine, Bodies, Composite, Mouse, MouseConstraint, Runner } = Matter;
    const engine = Engine.create({ gravity: { y: 1.1 } });
    let runner, raf, started = false;
    const W = el.clientWidth;
    const H = el.clientHeight;
    const t = 200;
    const walls = [
      Bodies.rectangle(W / 2, H + t / 2, W * 2, t, { isStatic: true }),
      Bodies.rectangle(-t / 2, H / 2, t, H * 4, { isStatic: true }),
      Bodies.rectangle(W + t / 2, H / 2, t, H * 4, { isStatic: true }),
    ];
    Composite.add(engine.world, walls);

    const bodies = pills.current.map((node, i) => {
      const w = node.offsetWidth;
      const h = node.offsetHeight;
      const b = Bodies.rectangle(
        40 + Math.random() * (W - 80),
        -h - i * 36 - Math.random() * 80,
        w,
        h,
        { chamfer: { radius: h / 2 }, restitution: 0.35, friction: 0.25, frictionAir: 0.012, angle: (Math.random() - 0.5) * 0.6 }
      );
      b.node = node;
      b.w = w;
      b.h = h;
      return b;
    });

    const mouse = Mouse.create(el);
    // Let the page keep scrolling with the wheel over the box.
    mouse.element.removeEventListener("wheel", mouse.mousewheel);
    mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
    mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);
    const mc = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } });
    Composite.add(engine.world, mc);

    const draw = () => {
      for (const b of bodies) {
        b.node.style.transform = `translate(${b.position.x - b.w / 2}px, ${b.position.y - b.h / 2}px) rotate(${b.angle}rad)`;
      }
      raf = requestAnimationFrame(draw);
    };
    for (const b of bodies) b.node.style.transform = `translate(${b.position.x - b.w / 2}px, ${b.position.y - b.h / 2}px)`;

    const start = () => {
      if (started) return;
      started = true;
      Composite.add(engine.world, bodies);
      runner = Runner.create();
      Runner.run(runner, engine);
      raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => e.isIntersecting && start(), { threshold: 0.35 });
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      if (runner) Runner.stop(runner);
      Mouse.clearSourceEvents?.(mouse);
      Engine.clear(engine);
    };
  }, [physics]);

  return (
    <div
      ref={box}
      data-cursor={physics ? "Drag" : undefined}
      className={`relative overflow-hidden rounded-[24px] border border-line bg-[#ebe7dd] ${
        physics ? "h-[480px] cursor-grab active:cursor-grabbing" : "p-4"
      }`}
    >
      <ul className={physics ? "contents" : "flex flex-wrap gap-2"} aria-label="Tools">
        {tools.map((tool, i) => {
          const Icon = tool.icon;
          const dim = focusCat && focusCat !== tool.cat;
          return (
            <li
              key={tool.name}
              ref={(n) => (pills.current[i] = n)}
              onMouseEnter={() => onHover(tool)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(tool)}
              onBlur={() => onHover(null)}
              tabIndex={0}
              className={`${physics ? "absolute left-0 top-0 will-change-transform" : ""} flex h-12 select-none items-center gap-2 rounded-full border px-4 text-16 font-medium transition-[opacity,background-color,color] duration-300 ${
                dim ? "opacity-25" : "opacity-100"
              } ${tool.cat === focusCat ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink"}`}
            >
              {Icon ? <Icon aria-hidden="true" className="h-4 w-4" /> : <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-yellow" />}
              {tool.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
