const FOUNDERS = [
  { name: "Roshan Jha", role: "Co-founder · CEO", initials: "RJ", bg: "#DCE8D4", fg: "#1F4D3A" },
  { name: "Nakshatra Garg", role: "Co-founder · CTO", initials: "NG", bg: "#E7DEF1", fg: "#4A3378" },
];

export default function About() {
  return (
    <section className="shell pb-16 sm:pb-24">
      <div className="grid gap-10 rounded-[28px] bg-cream-100/70 p-8 sm:p-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <span className="eyebrow">About us</span>
          <h2 className="h-display mt-3 text-[clamp(1.8rem,3.8vw,2.8rem)] text-ink">
            Made in Jaipur by two founders who pick up the phone.
          </h2>
          <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-ink/70">
            We built Pakad after watching restaurant owners lose real money to
            deleted bills and short cash — and get no answers when they asked.
            So we keep it simple: software that any cashier can run, and founders
            you can actually reach when you need us.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {FOUNDERS.map((f) => (
            <div key={f.name} className="card p-4">
              <div
                className="grid aspect-[4/3] place-items-center rounded-2xl"
                style={{ background: f.bg }}
              >
                <span className="font-display text-4xl font-extrabold" style={{ color: f.fg }}>
                  {f.initials}
                </span>
              </div>
              <p className="mt-3 font-display text-[17px] font-bold text-ink">{f.name}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-grape">
                {f.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
