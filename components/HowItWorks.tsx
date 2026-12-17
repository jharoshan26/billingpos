const STEPS = [
  {
    n: "1",
    color: "#1F4D3A",
    title: "Book a free demo",
    body: "30 minutes, on a call or at your outlet, with a menu like yours.",
  },
  {
    n: "2",
    color: "#1F4D3A",
    title: "We set it up for you",
    body: "Send your menu, staff and stock in Excel. We load it and train your team.",
  },
  {
    n: "3",
    color: "#6B4FA0",
    title: "Start billing",
    body: "Your first WhatsApp summary arrives that same night.",
  },
];

export default function HowItWorks() {
  return (
    <section className="shell py-16 text-center sm:py-24">
      <h2 className="h-display text-[clamp(1.8rem,4vw,2.9rem)] text-ink">
        Live in your outlet in three steps.
      </h2>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {STEPS.map((s) => (
          <div key={s.n} className="relative flex flex-col items-center px-4">
            <span
              className="grid h-14 w-14 place-items-center rounded-full font-display text-xl font-extrabold text-cream-100"
              style={{ background: s.color }}
            >
              {s.n}
            </span>
            <h3 className="mt-5 font-display text-[19px] font-bold text-ink">{s.title}</h3>
            <p className="mt-2 max-w-xs text-[14.5px] leading-relaxed text-ink/65">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
