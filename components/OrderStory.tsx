"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import {
  StoryGuest,
  StoryWaiter,
  StoryKitchen,
  StoryCashier,
  StoryManager,
} from "./illustrations";

interface Step {
  num: string;
  title: string;
  sub?: string;
  cardDesc: string;
  art: ReactNode;
  detailTitle: string;
  detailBody: string;
  pill?: string;
}

const STEPS: Step[] = [
  {
    num: "01",
    title: "Guest orders",
    cardDesc: "Table 4 asks for rajma chawal, dal chawal and two kulhad chai.",
    art: <StoryGuest />,
    detailTitle: "The guest orders",
    detailBody:
      "Table 4 asks for rajma chawal, dal chawal and two kulhad chai. Nothing to install for them — the staff take it from here.",
    pill: "Table 4 · 4 items",
  },
  {
    num: "02",
    title: "Waiter · Pooja",
    sub: "T4 · sent",
    cardDesc: "Punches it on her own phone. Free app, no paper slip.",
    art: <StoryWaiter />,
    detailTitle: "Pooja punches it on her phone",
    detailBody:
      "She uses the free Pakad waiter app on her own Android phone — no paper slip, no walking to the counter. The order is in the system the moment she taps send.",
    pill: "KOT K45 · sent",
  },
  {
    num: "03",
    title: "Kitchen · Ramesh",
    cardDesc: "The ticket pops up on the kitchen screen in 2 seconds. Red if it's late.",
    art: <StoryKitchen />,
    detailTitle: "The kitchen sees it in 2 seconds",
    detailBody:
      "Ramesh gets the ticket on the kitchen screen almost instantly. Late tickets turn red, so nothing is forgotten on a busy evening.",
    pill: "KOT · live",
  },
  {
    num: "04",
    title: "Cashier · Rahul",
    cardDesc: "One tap on the billing machine. GST bill prints, UPI QR shows, bill is locked.",
    art: <StoryCashier />,
    detailTitle: "Rahul bills it on the machine",
    detailBody:
      "One tap prints a GST bill and shows a UPI QR. The bill is locked: it can be cancelled with a reason, never deleted.",
    pill: "B2417 · ₹525 · UPI · locked",
  },
  {
    num: "05",
    title: "Manager & owner",
    cardDesc: "Sales, alerts and the 10 pm summary reach their phones. No calls needed.",
    art: <StoryManager />,
    detailTitle: "The owner just watches the numbers",
    detailBody:
      "Live sales, alerts and the 10 pm WhatsApp summary reach the manager and owner's phones. No calls to any branch needed.",
    pill: "₹1,84,320 · 5 outlets",
  },
];

export default function OrderStory() {
  const [active, setActive] = useState(3); // Cashier, as in the design

  return (
    <section className="shell py-16 sm:py-24">
      <span className="eyebrow">Ek order ki kahani</span>
      <h2 className="h-display mt-3 max-w-2xl text-[clamp(1.8rem,4vw,2.9rem)] text-ink">
        Follow one plate of rajma chawal through Pakad.
      </h2>
      <p className="mt-3 max-w-xl text-[16px] text-ink/70">
        Five people, one app, zero paper slips. Tap anyone to see what Pakad
        does for them.
      </p>

      {/* Timeline */}
      <div className="relative mt-10 hidden h-px bg-sand md:block">
        <span className="run-dot absolute -top-[7px] h-3.5 w-3.5 rounded-full bg-alert shadow-[0_0_0_4px_rgba(168,39,30,0.15)]" />
      </div>

      {/* Step cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
        {STEPS.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={on}
              className={`group flex flex-col rounded-2xl border p-3 text-left transition-all duration-200 ${
                on
                  ? "border-forest bg-cream-100 shadow-md"
                  : "border-sand-200 bg-white hover:-translate-y-0.5 hover:border-sand"
              }`}
            >
              <span className="font-mono text-[11px] text-grape">{s.num}</span>
              <div className="my-1 overflow-hidden rounded-xl">{s.art}</div>
              <span className="font-display text-[15px] font-bold leading-tight text-ink">
                {s.title}
              </span>
              <span className="mt-1 text-[12.5px] leading-snug text-ink/60">
                {s.cardDesc}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail bar */}
      <div className="mt-5 flex flex-col items-start gap-4 rounded-[22px] bg-forest px-6 py-5 text-cream-100 sm:flex-row sm:items-center">
        <span className="font-display text-4xl font-extrabold text-cream-100/90">
          {STEPS[active].num}
        </span>
        <div className="flex-1">
          <p className="font-display text-lg font-bold">{STEPS[active].detailTitle}</p>
          <p className="mt-1 max-w-2xl text-[14.5px] text-cream-100/80">
            {STEPS[active].detailBody}
          </p>
        </div>
        {STEPS[active].pill && (
          <span className="flex-none rounded-full bg-cream-100/15 px-4 py-2 font-mono text-[12px] text-cream-100">
            {STEPS[active].pill}
          </span>
        )}
      </div>
    </section>
  );
}
