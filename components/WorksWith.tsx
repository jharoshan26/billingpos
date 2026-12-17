const CHIPS: { label: string; dot: string }[] = [
  { label: "UPI & cards", dot: "#1F4D3A" },
  { label: "Swiggy", dot: "#E2A72E" },
  { label: "Zomato", dot: "#A8271E" },
  { label: "WhatsApp", dot: "#4C9A4C" },
  { label: "Tally", dot: "#4A3378" },
  { label: "Zoho Books", dot: "#C9864F" },
  { label: "GST-ready bills", dot: "#1F4D3A" },
  { label: "Any Android phone", dot: "#6B4FA0" },
];

const TICKER: { text: string; tone?: "alert" | "ok" }[] = [
  { text: "B2417 · Malviya Nagar · ₹525 UPI" },
  { text: "KOT K45 · Table 4 · 1 rajma chawal, 1 dal chawal" },
  { text: "KOT K44 · Table 6 · 2 chai, 1 pakoda" },
  { text: "B2418 · C-Scheme · ₹230 Cash" },
  { text: "Alert · Mansarovar · 25% discount", tone: "alert" },
  { text: "B2419 · Vaishali Nagar · ₹612 Card" },
  { text: "Swiggy · Jagatpura · ₹378 accepted", tone: "ok" },
  { text: "B2420 · Malviya Nagar · ₹90 UPI" },
  { text: "Stock · milk below 30% · C-Scheme", tone: "alert" },
];

export default function WorksWith() {
  return (
    <section className="border-y border-sand/50 bg-cream-50 py-8">
      <div className="shell flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="eyebrow">Works with what you use</span>
        <ul className="flex flex-wrap gap-2.5">
          {CHIPS.map((c) => (
            <li
              key={c.label}
              className="flex items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink"
            >
              <span className="h-2 w-2 rounded-full" style={{ background: c.dot }} />
              {c.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Infinite ticker */}
      <div className="tick-mask relative mt-7 overflow-hidden">
        <div className="flex w-max animate-tick gap-3 pr-3">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span
              key={i}
              className={`flex-none rounded-lg border px-3.5 py-2 font-mono text-[12px] ${
                t.tone === "alert"
                  ? "border-alert/20 bg-alert/5 text-alert"
                  : t.tone === "ok"
                    ? "border-forest/20 bg-forest/5 text-forest"
                    : "border-sand bg-white text-ink/70"
              }`}
            >
              {t.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
