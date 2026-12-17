"use client";

import { useState } from "react";

const FAQS: { q: string; a: string }[] = [
  {
    q: "What if the internet goes down?",
    a: "Billing keeps working on the device. Bills are saved and sync on their own when the internet is back.",
  },
  {
    q: "Does the money come to my account?",
    a: "Yes. Payments go straight to your own bank account or UPI handle — Pakad never holds your money. We only record the bill and reconcile it at day close.",
  },
  {
    q: "Can my staff misuse it?",
    a: "Every bill is locked and every cancellation needs a name and a reason. Big discounts need a manager's PIN, and you get same-day alerts for anything unusual.",
  },
  {
    q: "How long does setup take?",
    a: "Most outlets are live the same day. Send your menu, staff and stock in Excel; we load it and train your team on a short call.",
  },
  {
    q: "Does it work with Swiggy, Zomato and Tally?",
    a: "Yes. Swiggy and Zomato orders come onto one screen, and bills export to Tally and Zoho Books. Invoices are GST-ready out of the box.",
  },
  {
    q: "Is there a contract or lock-in?",
    a: "No lock-in. Pay monthly per outlet and stop any time. Your data stays yours to export whenever you want.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="shell py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 className="h-display mt-3 text-[clamp(1.9rem,4vw,3rem)] text-ink">
            Owners ask us
          </h2>
          <p className="mt-4 text-[15px] text-ink/65">
            Still unsure? Call or WhatsApp{" "}
            <a href="tel:+919079257275" className="font-semibold text-forest underline">
              90792 57275
            </a>
            .
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((f, i) => {
            const on = i === open;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-[20px] border transition-colors ${
                  on ? "border-forest bg-forest text-cream-100" : "border-sand bg-white text-ink"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(on ? -1 : i)}
                  aria-expanded={on}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-[16px] font-bold">{f.q}</span>
                  <span
                    className={`grid h-8 w-8 flex-none place-items-center rounded-full font-display text-xl font-bold transition-transform duration-200 ${
                      on ? "rotate-45 bg-cream-100 text-forest" : "bg-cream-100 text-grape"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-cream-100/85">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
