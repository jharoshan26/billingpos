"use client";

import { useEffect, useState } from "react";
import { IconArrow } from "./icons";

/**
 * A mobile-only sticky action bar. It slides up once the hero's own buttons
 * have scrolled away, and hides again when the demo form is on screen (so it
 * never sits on top of the form's own submit button).
 */
export default function MobileCta(): JSX.Element {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    let contactVisible = false;

    const update = (): void => {
      setShow(window.scrollY > 560 && !contactVisible);
    };

    const io = contact
      ? new IntersectionObserver(
          ([entry]) => {
            contactVisible = entry.isIntersecting;
            update();
          },
          { threshold: 0.04 }
        )
      : null;
    io?.observe(contact as Element);

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-cream-50/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-16px_rgba(31,77,58,0.5)] backdrop-blur transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3">
        <a href="tel:+919079257275" className="btn-ghost flex-none px-5">
          Call
        </a>
        <a href="#contact" className="btn-primary group flex-1">
          Book a free demo
          <IconArrow
            size={18}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </a>
      </div>
    </div>
  );
}
