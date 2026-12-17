"use client";

import { useEffect, useRef, useState } from "react";

const OUTLETS = 3;
const CORE_PRICE = 499;

function inr(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

/** Smoothly tweens a displayed number toward `target` whenever it changes. */
function useAnimatedNumber(target: number, duration = 450): number {
  const [value, setValue] = useState(target);
  const valueRef = useRef(target);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = valueRef.current;
    if (reduce || from === target) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number): void => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setValue(Math.round(from + (target - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

export default function LeakageCalculator() {
  const [sales, setSales] = useState(25000);
  const [leak, setLeak] = useState(2);

  const monthlyLeak = Math.round(sales * OUTLETS * 30 * (leak / 100));
  const coreCost = OUTLETS * CORE_PRICE;
  const multiple = Math.max(1, Math.round(monthlyLeak / coreCost));

  const shownLeak = useAnimatedNumber(monthlyLeak);
  const shownMultiple = useAnimatedNumber(multiple, 350);

  return (
    <section className="shell pb-16 sm:pb-24">
      <div className="grid gap-8 rounded-[28px] bg-forest p-7 text-cream-100 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
        {/* Controls */}
        <div>
          <span className="eyebrow !text-grape-100/90">Leakage calculator</span>
          <h2 className="h-display mt-3 text-[clamp(1.7rem,3.6vw,2.6rem)]">
            How much could quietly leave your galla?
          </h2>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <label htmlFor="sales" className="text-[14px] text-cream-100/80">
                Sales per outlet, per day
              </label>
              <span className="font-display text-2xl font-extrabold">{inr(sales)}</span>
            </div>
            <input
              id="sales"
              type="range"
              min={5000}
              max={100000}
              step={1000}
              value={sales}
              onChange={(e) => setSales(Number(e.target.value))}
              className="pakad-range on-dark mt-3 w-full"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-[14px] text-cream-100/80">If this much leaks</span>
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setLeak(p)}
                aria-pressed={leak === p}
                className={`rounded-full px-4 py-1.5 text-[14px] font-semibold transition-colors ${
                  leak === p
                    ? "bg-cream-100 text-forest"
                    : "bg-cream-100/10 text-cream-100 hover:bg-cream-100/20"
                }`}
              >
                {p}%
              </button>
            ))}
          </div>

          <p className="mt-6 max-w-md text-[13px] leading-relaxed text-cream-100/55">
            For {OUTLETS} outlets. Change the number of outlets in Pricing below.
            These are your numbers, not a promise.
          </p>
        </div>

        {/* Results */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl bg-cream-100 p-6 text-ink">
            <p className="text-[13px] font-medium text-ink/60">Could be leaking each month</p>
            <p className="mt-1 font-display text-[clamp(2.2rem,5vw,3.2rem)] font-extrabold tabular-nums text-alert">
              {inr(shownLeak)}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-dashed border-sand pt-3 text-[13px]">
              <span className="text-ink/60">Pakad Core for {OUTLETS} outlets</span>
              <span className="font-mono font-semibold text-ink">{inr(coreCost)}/mo</span>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-grape p-6 text-white">
            <span className="font-display text-4xl font-extrabold tabular-nums">{shownMultiple}×</span>
            <p className="text-[13.5px] leading-snug text-white/90">
              the leak is this many times what Pakad costs. Catching even a small
              part of it pays for the plan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
