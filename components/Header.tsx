"use client";

import { useEffect, useRef, useState } from "react";
import { Logo, IconPhone, IconChevron } from "./icons";
import { NAV_MENUS, MenuIcon, Badge } from "./nav-menus";

// Section ids the nav can highlight as you scroll past them.
const SPY_IDS = ["features", "roles", "faq", "pricing"];

export default function Header() {
  const [open, setOpen] = useState(false); // mobile drawer
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null); // desktop mega-menu
  const [panelLeft, setPanelLeft] = useState(0);
  const [active, setActive] = useState("");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    const sections = SPY_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (inView[0]) setActive(`#${inView[0].target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Escape closes the open mega-menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function openNow(label: string, trigger?: HTMLElement): void {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
    const menu = NAV_MENUS.find((m) => m.label === label);
    if (trigger && menu) {
      // Anchor the panel under its trigger, clamped to stay fully on screen.
      const left = trigger.getBoundingClientRect().left;
      const max = window.innerWidth - menu.widthPx - 16;
      setPanelLeft(Math.max(16, Math.min(left, max)));
    }
  }
  function closeSoon(): void {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  }

  const activeMenu = NAV_MENUS.find((m) => m.label === openMenu);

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

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main"
          onMouseLeave={closeSoon}
        >
          {NAV_MENUS.map((m) => {
            const isOpen = openMenu === m.label;
            const isActive = isOpen || active === m.href;
            return (
              <button
                key={m.label}
                type="button"
                onMouseEnter={(e) => openNow(m.label, e.currentTarget)}
                onFocus={(e) => openNow(m.label, e.currentTarget)}
                onClick={(e) =>
                  isOpen ? setOpenMenu(null) : openNow(m.label, e.currentTarget)
                }
                aria-expanded={isOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-cream-100 hover:text-ink ${
                  isActive ? "bg-cream-100 text-ink" : "text-ink/80"
                }`}
              >
                {m.label}
                <IconChevron
                  size={13}
                  className={`opacity-50 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
            );
          })}
          <a
            href="#pricing"
            aria-current={active === "#pricing" ? "true" : undefined}
            onMouseEnter={closeSoon}
            className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-cream-100 hover:text-ink ${
              active === "#pricing" ? "bg-cream-100 text-ink" : "text-ink/80"
            }`}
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
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-sand lg:hidden"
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

      {/* Desktop mega-menu panel */}
      {activeMenu && (
        <div
          className="absolute top-[72px] hidden lg:block"
          style={{ left: panelLeft }}
          onMouseEnter={() => openNow(activeMenu.label)}
          onMouseLeave={closeSoon}
        >
          <div
            className={`${activeMenu.width} max-w-[calc(100vw-32px)] animate-fadeup rounded-[22px] border border-sand/70 bg-white p-4 shadow-[0_24px_60px_-24px_rgba(31,77,58,0.35)]`}
          >
            <div className={`grid gap-1 ${activeMenu.cols === 2 ? "sm:grid-cols-2" : ""}`}>
                {activeMenu.items.map((it) => (
                  <a
                    key={it.title}
                    href={it.href}
                    onClick={() => setOpenMenu(null)}
                    className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-cream-100"
                  >
                    <MenuIcon name={it.icon} tint={it.tint} />
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="text-[15px] font-semibold text-ink">{it.title}</span>
                        {it.badge && <Badge kind={it.badge} />}
                      </span>
                      {it.desc && (
                        <span className="mt-0.5 block text-[13px] leading-snug text-ink/55">
                          {it.desc}
                        </span>
                      )}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
      )}

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-sand/50 bg-cream-50 lg:hidden">
          <div className="shell flex max-h-[72vh] flex-col gap-1 overflow-y-auto py-3">
            {NAV_MENUS.map((m) => {
              const groupOpen = mobileGroup === m.label;
              return (
                <div key={m.label}>
                  <button
                    type="button"
                    onClick={() => setMobileGroup(groupOpen ? null : m.label)}
                    aria-expanded={groupOpen}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-semibold text-ink hover:bg-cream-100"
                  >
                    {m.label}
                    <IconChevron
                      size={15}
                      className={`opacity-60 transition-transform duration-200 ${groupOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      groupOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-0.5 py-1 pl-2">
                        {m.items.map((it) => (
                          <a
                            key={it.title}
                            href={it.href}
                            onClick={() => {
                              setOpen(false);
                              setMobileGroup(null);
                            }}
                            className="flex items-center gap-3 rounded-xl px-3 py-2 text-[14.5px] text-ink/85 hover:bg-cream-100"
                          >
                            <MenuIcon name={it.icon} tint={it.tint} />
                            <span className="flex items-center gap-2">
                              {it.title}
                              {it.badge && <Badge kind={it.badge} />}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-[15px] font-semibold text-ink hover:bg-cream-100"
            >
              Pricing
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
              Book a demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
