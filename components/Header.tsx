"use client";

import { useState } from "react";
import { Logo, IconPhone, IconChevron } from "./icons";

const NAV: { label: string; href: string }[] = [
  { label: "Product", href: "#features" },
  { label: "Add-ons", href: "#roles" },
  { label: "Outlet types", href: "#footer" },
  { label: "Resources", href: "#faq" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sand/50 bg-cream-50/85 backdrop-blur">
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Pakad home">
          <Logo />
          <span className="leading-none">
            <span className="block font-display text-[21px] font-extrabold tracking-tight text-ink">
              Pakad
            </span>
            <span className="block font-mono text-[10px] lowercase tracking-[0.14em] text-grape">
              har bill pakka
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium text-ink/80 transition-colors hover:bg-cream-100 hover:text-ink"
            >
              {n.label}
              <IconChevron size={13} className="opacity-50" />
            </a>
          ))}
          <a
            href="#pricing"
            className="rounded-full px-3.5 py-2 text-[15px] font-medium text-ink/80 transition-colors hover:bg-cream-100 hover:text-ink"
          >
            Pricing
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+919079257275"
            className="flex items-center gap-2 text-[15px] font-semibold text-ink"
          >
            <IconPhone size={17} className="text-grape" />
            90792 57275
          </a>
          <a href="#contact" className="btn-primary px-5 py-2.5 text-sm">
            Book a demo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-sand md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 top-0 h-0.5 w-5 bg-ink transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[5px] h-0.5 w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[10px] h-0.5 w-5 bg-ink transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open && (
        <div className="border-t border-sand/50 bg-cream-50 md:hidden">
          <div className="shell flex flex-col gap-1 py-3">
            {[...NAV, { label: "Pricing", href: "#pricing" }].map((n) => (
              <a
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[15px] font-medium text-ink hover:bg-cream-100"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              Book a demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
