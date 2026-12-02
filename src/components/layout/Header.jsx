"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mark } from "@/components/motion/Intro";
import { useDecode } from "@/components/motion/DecodeText";
import { scrollToHash } from "@/components/providers/SmoothScroll";
import site from "@/data/site";

const NAV = [
  { id: "work", label: "Work" },
  { id: "toolkit", label: "Toolkit" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

function NavLink({ id, label, active, onHome }) {
  const [out, run] = useDecode(label);
  const onClick = (e) => {
    if (!onHome) return;
    e.preventDefault();
    scrollToHash(`#${id}`);
    history.replaceState(null, "", `#${id}`);
  };
  return (
    <a
      href={onHome ? `#${id}` : `/#${id}`}
      onClick={onClick}
      onMouseEnter={run}
      onFocus={run}
      aria-current={active ? "true" : undefined}
      className="relative flex h-12 items-center font-mono text-12 uppercase tracking-wider"
    >
      <span aria-hidden="true">{out}</span>
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className={`absolute -bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-red transition-opacity ${
          active ? "opacity-100" : "opacity-0"
        }`}
      />
    </a>
  );
}

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("");
  const progress = useRef(null);

  useEffect(() => {
    const check = () => {
      const probe = 40;
      const sections = document.querySelectorAll("[data-theme]");
      let theme = "light";
      let current = "";
      sections.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) theme = s.dataset.theme;
        if (s.id && NAV.some((n) => n.id === s.dataset.nav) && r.top <= window.innerHeight * 0.4 && r.bottom > window.innerHeight * 0.4) {
          current = s.dataset.nav;
        }
      });
      setDark(theme === "dark");
      setActive(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    window.addEventListener("theme:change", check);
    return () => {
      window.removeEventListener("theme:change", check);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        dark ? "text-paper" : "text-ink"
      }`}
    >
      <div
        className={`absolute inset-0 -z-10 backdrop-blur-md transition-colors duration-300 ${
          dark ? "bg-night/70" : "bg-paper/70"
        }`}
      />
      <div aria-hidden="true" ref={progress} className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-red" />
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 md:px-8"
      >
        <Link href="/" className="flex h-12 items-center gap-2" aria-label="Shruti Gupta, home">
          <Mark size={24} />
          <span className="hidden text-16 font-semibold tracking-tight sm:inline">Shruti Gupta</span>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <NavLink {...n} active={active === n.id} onHome={onHome} />
            </li>
          ))}
        </ul>
        <a
          href={site.links.resume}
          target="_blank"
          rel="noreferrer"
          className="flex h-12 items-center gap-1 font-mono text-12 uppercase tracking-wider md:hidden"
        >
          Resume <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
