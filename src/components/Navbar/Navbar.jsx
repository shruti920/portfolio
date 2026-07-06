"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../ui";
import Link from "next/link";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-black tracking-tight"
        >
          SG
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-10 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-neutral-700 transition hover:text-black"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Resume */}
        <div className="hidden lg:block">
          <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            <Button variant="outline">
              Resume
            </Button>
          </Link>
        </div>

        {/* Mobile */}
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-neutral-200 bg-paper lg:hidden">
          <div className="flex flex-col gap-6 p-6">

            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-lg font-semibold"
              >
                {item.name}
              </Link>
            ))}

            <Button>Resume</Button>

          </div>
        </div>
      )}
    </header>
  );
}