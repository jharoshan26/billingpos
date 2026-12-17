"use client";

import { useEffect } from "react";

/**
 * Fades each below-the-fold <section> up into view as it is scrolled into the
 * viewport. Auto-targets `main section`, so individual sections need no markup.
 * Fully disabled when the user prefers reduced motion, and sections already in
 * view on load are left visible (no flash, no delay above the fold).
 */
export default function ScrollReveal(): null {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section")
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            io.unobserve(entry.target);
          }
        }
      },
      // Fire the moment a section peeks in — and a little before it does — so a
      // scroll or an anchor jump never lands on a still-hidden section.
      { threshold: 0, rootMargin: "0px 0px 15% 0px" }
    );

    for (const el of sections) {
      // Leave anything already on (or near) the first screen visible.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.85) continue;
      el.classList.add("reveal");
      io.observe(el);
    }

    // A shared or clicked #anchor must show instantly, not fade in from blank.
    const revealHashTarget = (): void => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target) target.classList.add("reveal-in");
    };
    revealHashTarget();
    window.addEventListener("hashchange", revealHashTarget);

    return () => {
      io.disconnect();
      window.removeEventListener("hashchange", revealHashTarget);
    };
  }, []);

  return null;
}
