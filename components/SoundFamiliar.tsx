interface Pain {
  tagLeft: string;
  tagRight: string;
  strike?: boolean;
  tone: "alert" | "ink";
  quote: string;
  answer: string;
}

const PAINS: Pain[] = [
  {
    tagLeft: "B2413 · ₹640 · Table 2",
    tagRight: "DELETED?",
    strike: true,
    tone: "alert",
    quote: "The bill was printed. Then it disappeared.",
    answer:
      "no bill can be deleted. Cancelling one needs a name and a reason, and you get an alert.",
  },
  {
    tagLeft: "DAY CLOSE · CASH",
    tagRight: "−₹1,240",
    tone: "alert",
    quote: "The galla is short and nobody knows why.",
    answer:
      "staff count the cash at closing. Pakad checks it against every bill and shows the gap, branch by branch.",
  },
  {
    tagLeft: "CALLS TODAY",
    tagRight: "5 BRANCHES",
    tone: "ink",
    quote: "I call every branch to ask today's sales.",
    answer:
      "live sales on your phone, and one WhatsApp message at 10 pm with every outlet in it.",
  },
];

export default function SoundFamiliar() {
  return (
    <section className="bg-cream-100/60 py-16 sm:py-24">
      <div className="shell">
        <div className="text-center">
          <span className="eyebrow">Sound familiar?</span>
          <h2 className="h-display mx-auto mt-3 max-w-2xl text-[clamp(1.8rem,4vw,2.9rem)] text-ink">
            Three things every owner has said at least once.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PAINS.map((p) => (
            <div key={p.tagLeft} className="card interactive p-6">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className={`text-ink/50 ${p.strike ? "line-through" : ""}`}>
                  {p.tagLeft}
                </span>
                <span
                  className={`font-semibold ${p.tone === "alert" ? "text-alert" : "text-grape"}`}
                >
                  {p.tagRight}
                </span>
              </div>
              <p className="mt-4 font-display text-[19px] font-bold leading-snug text-ink">
                &ldquo;{p.quote}&rdquo;
              </p>
              <p className="mt-4 border-t border-dashed border-sand pt-4 text-[14.5px] leading-relaxed text-ink/70">
                <span className="font-semibold text-forest">With Pakad:</span>{" "}
                {p.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
