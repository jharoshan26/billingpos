"use client";

import { useState } from "react";

const ROLES = [
  { key: "owner", name: "Owner", sub: "Every branch, every rupee", dot: "#6B4FA0" },
  { key: "manager", name: "Branch manager", sub: "Tables, staff, stock, approvals", dot: "#1F4D3A" },
  { key: "cashier", name: "Cashier", sub: "Fast billing, even offline", dot: "#E2A72E" },
  { key: "waiter", name: "Waiter", sub: "Orders on their own phone · free", dot: "#A8271E" },
] as const;

type RoleKey = (typeof ROLES)[number]["key"];

function Kpi({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div className="rounded-xl bg-cream-100/70 p-3.5">
      <p className="text-[12px] text-ink/55">{label}</p>
      <p className="mt-0.5 font-display text-[22px] font-extrabold" style={{ color: tone || "#1C2B22" }}>
        {value}
      </p>
    </div>
  );
}

function Pill({ label, ok }: { label: string; ok: boolean }) {
  return (
    <span
      className={`flex-none rounded-full px-3 py-1 text-[12px] font-semibold ${
        ok ? "bg-forest/10 text-forest" : "bg-alert/10 text-alert"
      }`}
    >
      {label}
    </span>
  );
}

function Row({ title, sub, pill }: { title: string; sub: string; pill: { label: string; ok: boolean } }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-sand/70 py-3">
      <div>
        <p className="font-display text-[15px] font-bold text-ink">{title}</p>
        <p className="text-[12.5px] text-ink/55">{sub}</p>
      </div>
      <Pill label={pill.label} ok={pill.ok} />
    </div>
  );
}

function Panel({ role }: { role: RoleKey }) {
  if (role === "owner") {
    return (
      <>
        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2 font-display text-[15px] font-bold text-forest">
            <span className="h-2.5 w-2.5 rounded-full bg-forest" />
            Owner · all 5 outlets
          </span>
          <span className="font-mono text-[10px] text-ink/40">SAMPLE DATA</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Kpi label="Sales today" value="₹1,84,320" tone="#1F4D3A" />
          <Kpi label="Bills" value="612" />
          <Kpi label="Possible leakage" value="₹2,541" tone="#6B4FA0" />
          <Kpi label="Cash short" value="₹1,240" tone="#A8271E" />
        </div>
        <div className="mt-2">
          <Row title="Malviya Nagar" sub="139 bills · up 8% on last week" pill={{ label: "On track", ok: true }} />
          <Row title="C-Scheme" sub="148 bills · up 12%" pill={{ label: "On track", ok: true }} />
          <Row title="Mansarovar" sub="4 big discounts, 3 free bills" pill={{ label: "Check", ok: false }} />
          <Row title="Jagatpura" sub="Down 28% since 5 pm" pill={{ label: "Check", ok: false }} />
        </div>
      </>
    );
  }
  if (role === "manager") {
    return (
      <>
        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2 font-display text-[15px] font-bold text-forest">
            <span className="h-2.5 w-2.5 rounded-full bg-forest" />
            Mansarovar · today
          </span>
          <span className="font-mono text-[10px] text-ink/40">SAMPLE DATA</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Kpi label="Tables open" value="7 / 18" />
          <Kpi label="Staff in" value="9" tone="#1F4D3A" />
          <Kpi label="Stock alerts" value="2" tone="#A8271E" />
          <Kpi label="Approvals" value="1" tone="#6B4FA0" />
        </div>
        <div className="mt-2">
          <Row title="Table 4 · ₹525" sub="Billing in progress" pill={{ label: "Open", ok: true }} />
          <Row title="Cancel request" sub="Pooja · B2416 · reason: wrong item" pill={{ label: "Approve", ok: false }} />
          <Row title="Milk" sub="Below 30% · reorder today" pill={{ label: "Low", ok: false }} />
        </div>
      </>
    );
  }
  if (role === "cashier") {
    return (
      <>
        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2 font-display text-[15px] font-bold text-forest">
            <span className="h-2.5 w-2.5 rounded-full bg-gold" />
            Counter · bill B2421
          </span>
          <span className="font-mono text-[10px] text-ink/40">OFFLINE OK</span>
        </div>
        <div className="rounded-xl bg-cream-100/70 p-4 font-mono text-[13px]">
          {[
            ["1 Paneer tikka", "220"],
            ["2 Butter roti", "60"],
            ["1 Masala chai", "40"],
          ].map(([a, b]) => (
            <div key={a} className="flex justify-between py-0.5 text-ink/75">
              <span>{a}</span>
              <span>{b}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t border-dashed border-sand pt-2 text-[16px] font-bold text-ink">
            <span>TOTAL</span>
            <span>₹336</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-[1fr_auto] gap-3">
          <button className="btn-primary w-full">Print &amp; lock bill</button>
          <div className="grid h-12 w-12 place-items-center rounded-xl border border-forest/20 bg-white text-[10px] font-bold text-forest">
            UPI QR
          </div>
        </div>
        <p className="mt-2 text-center text-[12px] text-ink/50">
          Works the same with no internet — syncs later.
        </p>
      </>
    );
  }
  // waiter
  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <span className="flex items-center gap-2 font-display text-[15px] font-bold text-forest">
          <span className="h-2.5 w-2.5 rounded-full bg-alert" />
          Pooja · waiter app
        </span>
        <span className="font-mono text-[10px] text-ink/40">FREE</span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8"].map((t, i) => (
          <div
            key={t}
            className={`grid aspect-square place-items-center rounded-lg text-[13px] font-bold ${
              i === 3 ? "bg-forest text-cream-100" : "bg-cream-100/70 text-ink/70"
            }`}
          >
            {t}
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-cream-100/70 p-3 text-[13px]">
        <p className="font-semibold text-ink">Table 4 · new order</p>
        <p className="mt-1 text-ink/60">1 rajma chawal, 1 dal chawal, 2 kulhad chai</p>
      </div>
      <button className="btn-primary mt-3 w-full">Send to kitchen</button>
    </>
  );
}

export default function RoleScreens() {
  const [role, setRole] = useState<RoleKey>("owner");

  return (
    <section id="roles" className="shell py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <span className="eyebrow">One app · four screens</span>
          <h2 className="h-display mt-3 text-[clamp(1.8rem,4vw,2.9rem)] text-ink">
            Everyone sees only what they need.
          </h2>
          <p className="mt-3 text-[16px] text-ink/70">Tap a role to see their screen.</p>

          <div className="mt-7 flex flex-col gap-2.5">
            {ROLES.map((r) => {
              const on = r.key === role;
              return (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setRole(r.key)}
                  aria-pressed={on}
                  className={`flex items-center gap-3.5 rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                    on
                      ? "translate-x-1.5 border-forest bg-forest text-cream-100"
                      : "border-sand bg-white text-ink hover:border-forest/40"
                  }`}
                >
                  <span
                    className="h-3 w-3 flex-none rounded-full"
                    style={{
                      background: r.dot,
                      boxShadow: on ? "0 0 0 4px rgba(245,236,218,.2)" : "none",
                    }}
                  />
                  <span>
                    <span className="block font-display text-[15px] font-bold">{r.name}</span>
                    <span className={`block text-[12.5px] ${on ? "text-cream-100/70" : "text-ink/55"}`}>
                      {r.sub}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-[26px] border border-sand bg-white p-5 shadow-[0_24px_60px_-30px_rgba(31,77,58,0.35)] sm:p-6">
          <Panel role={role} />
        </div>
      </div>
    </section>
  );
}
