"use client";

import { useState } from "react";
import { IconCheck } from "./icons";

function inr(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

const CORE = [
  "Billing that works offline",
  "Kitchen screen and KOT",
  "Bills that can't be deleted",
  "Cash check at day close",
  "Staff attendance and stock",
  "10 pm WhatsApp summary",
];
const PRO = [
  "Monthly targets per outlet",
  "QR ordering at the table",
  "Google reviews and loyalty",
  "Swiggy and Zomato on one screen",
  "Profit and loss, AI insights",
];
const ENT = [
  "Regions and area managers",
  "Franchise royalty from real bills",
  "Custom roles and approvals",
  "Tally, Zoho and ERP links",
  "Your own onboarding manager",
];

function Check({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <li className="flex items-start gap-2 text-[14px]">
      <IconCheck size={16} className={light ? "mt-0.5 text-cream-100/80" : "mt-0.5 text-forest"} />
      <span className={light ? "text-cream-100/85" : "text-ink/75"}>{children}</span>
    </li>
  );
}

export default function Pricing() {
  const [n, setN] = useState(3);
  const big = n > 10;

  return (
    <section id="pricing" className="bg-cream-100/60 py-16 sm:py-24">
      <div className="shell">
        <div className="text-center">
          <span className="eyebrow">The rate list</span>
          <h2 className="h-display mt-3 text-[clamp(1.9rem,4vw,3rem)] text-ink">
            Simple pricing, per outlet.
          </h2>
          <p className="mt-3 text-[16px] text-ink/70">
            The waiter app is free for every staff member, on every plan.
          </p>
        </div>

        {/* Counter */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <span className="text-[15px] font-semibold text-ink">How many outlets do you run?</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setN((v) => Math.max(1, v - 1))}
              className="grid h-11 w-11 place-items-center rounded-full border border-sand bg-white text-xl font-bold text-ink transition-colors hover:border-forest/40"
              aria-label="Fewer outlets"
            >
              −
            </button>
            <span className="w-8 text-center font-display text-2xl font-extrabold text-ink tabular-nums">
              {n}
            </span>
            <button
              type="button"
              onClick={() => setN((v) => Math.min(50, v + 1))}
              className="grid h-11 w-11 place-items-center rounded-full bg-forest text-xl font-bold text-cream-100 transition-colors hover:bg-forest-900"
              aria-label="More outlets"
            >
              +
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="mt-10 grid items-start gap-5 md:grid-cols-3">
          {/* Core */}
          <div className="card interactive flex flex-col p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-extrabold text-ink">Core</h3>
              <span className="font-mono text-[11px] text-ink/40">PLAN 01</span>
            </div>
            <p className="mt-1 text-[14px] text-ink/60">Stop leakage. Control billing and cash.</p>
            <p className="mt-4 font-display text-4xl font-extrabold text-ink">
              ₹499 <span className="text-[15px] font-medium text-ink/50">/ outlet</span>
            </p>
            <ul className="mt-5 flex flex-1 flex-col gap-2.5">
              {CORE.map((f) => (
                <Check key={f}>{f}</Check>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between border-t border-dashed border-sand pt-4 font-mono text-[13px]">
              <span className="text-ink/60">{big ? `${n} outlets` : `${n} × ₹499`}</span>
              <span className="font-semibold text-ink">
                {big ? "See Enterprise" : `${inr(499 * n)}/mo`}
              </span>
            </div>
            <a href="#contact" className="btn-ghost mt-4 w-full">Start with Core</a>
          </div>

          {/* Pro — highlighted */}
          <div className="interactive relative flex flex-col rounded-[22px] bg-forest p-6 text-cream-100 shadow-xl lg:-mt-3 lg:pb-8">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-grape px-3 py-1 text-[11px] font-bold text-white">
              Best value
            </span>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-extrabold">Pro</h3>
              <span className="font-mono text-[11px] text-cream-100/50">PLAN 02</span>
            </div>
            <p className="mt-1 text-[14px] text-cream-100/70">Grow sales and bring guests back.</p>
            <p className="mt-4 font-display text-4xl font-extrabold">
              ₹999 <span className="text-[15px] font-medium text-cream-100/60">/ outlet</span>
            </p>
            <p className="mt-4 text-[13px] font-semibold text-cream-100/80">Everything in Core, plus</p>
            <ul className="mt-2 flex flex-1 flex-col gap-2.5">
              {PRO.map((f) => (
                <Check key={f} light>{f}</Check>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between border-t border-dashed border-cream-100/25 pt-4 font-mono text-[13px]">
              <span className="text-cream-100/70">{big ? `${n} outlets` : `${n} × ₹999`}</span>
              <span className="font-semibold">{big ? "See Enterprise" : `${inr(999 * n)}/mo`}</span>
            </div>
            <a href="#contact" className="btn-light mt-4 w-full">Start with Pro</a>
          </div>

          {/* Enterprise */}
          <div className="card interactive flex flex-col p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-extrabold text-ink">Enterprise</h3>
              <span className="font-mono text-[11px] text-ink/40">PLAN 03</span>
            </div>
            <p className="mt-1 text-[14px] text-ink/60">For 10+ outlets and franchises.</p>
            <p className="mt-4 font-display text-4xl font-extrabold text-ink">Custom</p>
            <p className="mt-4 text-[13px] font-semibold text-ink/70">Everything in Pro, plus</p>
            <ul className="mt-2 flex flex-1 flex-col gap-2.5">
              {ENT.map((f) => (
                <Check key={f}>{f}</Check>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between border-t border-dashed border-sand pt-4 font-mono text-[13px]">
              <span className="text-ink/60">PRICE</span>
              <span className="font-semibold text-grape">ON CALL</span>
            </div>
            <a href="tel:+919079257275" className="mt-4 w-full rounded-full bg-grape px-6 py-3.5 text-center text-[15px] font-semibold text-white transition-colors hover:bg-grape-700">
              Call 90792 57275
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-[13px] text-ink/50">
          Prices before GST. 14-day no-risk trial — we set it up before you decide.
        </p>
      </div>
    </section>
  );
}
