import { Coffee, Plate } from "./illustrations";
import { IconCheck, IconArrow, IconWhatsApp } from "./icons";

function ReceiptRow({ qty, name, price }: { qty: string; name: string; price: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2 font-mono text-[12px] text-ink/80">
      <span>
        {qty} {name}
      </span>
      <span className="tabular-nums">{price}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="shell grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        {/* Left — copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3 py-1.5 text-[13px]">
            <span className="rounded-full bg-grape px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
              New
            </span>
            <span className="font-mono text-[12px] text-ink/70">
              Chai se pakode tak, har bill pakka
            </span>
          </span>

          <h1 className="h-display mt-5 text-[clamp(2.5rem,6vw,4.1rem)] text-ink">
            Every bill counted.{" "}
            <span className="text-grape">Every branch in your grip.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/75">
            Pakad runs billing, kitchen, staff and stock for restaurants and
            food chains. Bills can&apos;t be deleted, cash is checked every
            night, and every outlet&apos;s numbers reach your WhatsApp at 10 pm.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary group">
              Book a free demo
              <IconArrow
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
            <a
              href="https://wa.me/919079257275?text=Hi%20Pakad%2C%20I%20want%20a%20demo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <IconWhatsApp size={18} className="text-forest" />
              WhatsApp us
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-2 text-[14px] font-medium text-ink/70">
            {["Works without internet", "Money goes to your bank", "From ₹499 per outlet"].map(
              (f) => (
                <li key={f} className="flex items-center gap-2">
                  <IconCheck size={16} className="text-forest" />
                  {f}
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Right — printing receipt + floating alerts */}
        <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
          <div className="absolute -right-6 -top-6 hidden h-44 w-44 rounded-full bg-grape-100/70 blur-2xl sm:block" />
          <div className="relative rounded-[28px] border border-sand bg-cream-100 p-5 shadow-[0_24px_60px_-28px_rgba(31,77,58,0.4)]">
            {/* Printer header */}
            <div className="flex items-center justify-between rounded-2xl bg-forest px-4 py-3 text-cream-100">
              <span className="flex items-center gap-2 font-mono text-[12px] tracking-wide">
                <span className="h-2.5 w-2.5 rounded-full bg-[#7FD3A4] animate-pulse2" />
                PAKAD · PRINTING
              </span>
              <span className="font-mono text-[10px] text-cream-100/60">NEXT BILL</span>
            </div>

            {/* Receipt */}
            <div className="relative mx-auto mt-4 max-w-[280px] overflow-hidden rounded-xl">
              <div className="receipt-feed rounded-xl border border-sand-300 bg-white px-5 py-4 shadow-sm">
                <div className="text-center">
                  <p className="font-display text-sm font-bold text-ink">KULHAD CO.</p>
                  <p className="text-[11px] text-ink/50">Malviya Nagar, Jaipur</p>
                </div>
                <p className="mt-2 border-b border-dashed border-sand pb-2 text-center font-mono text-[10px] text-ink/50">
                  B2417 · Table 4 · 7:42 pm
                </p>
                <div className="mt-2 space-y-1">
                  <ReceiptRow qty="1" name="Rajma chawal" price="180" />
                  <ReceiptRow qty="1" name="Dal chawal" price="150" />
                  <ReceiptRow qty="2" name="Kulhad chai" price="80" />
                  <ReceiptRow qty="1" name="Onion pakoda" price="90" />
                </div>
                <div className="mt-2 space-y-1 border-t border-dashed border-sand pt-2 font-mono text-[12px]">
                  <div className="flex justify-between text-ink/60">
                    <span>Subtotal</span>
                    <span>500</span>
                  </div>
                  <div className="flex justify-between text-ink/60">
                    <span>GST 5%</span>
                    <span>25</span>
                  </div>
                  <div className="flex justify-between text-[15px] font-bold text-ink">
                    <span>TOTAL</span>
                    <span>₹525</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-lg bg-forest/10 px-3 py-1.5 font-mono text-[10px] text-forest">
                  <span>PAID · UPI ✓</span>
                  <span>7:43 pm</span>
                </div>
                <p className="mt-2 text-center font-mono text-[9px] text-ink/40">
                  Ledger #1284 · a91f·c03e · this bill can&apos;t be deleted
                </p>
              </div>
              <span className="stamp pointer-events-none absolute right-3 top-[46%] -rotate-[7deg] rounded-md border-2 border-alert px-2 py-0.5 font-display text-sm font-extrabold uppercase tracking-wider text-alert">
                Locked
              </span>
            </div>

            {/* Coffee + plate */}
            <div className="mt-2 flex items-end justify-center gap-3">
              <Coffee className="animate-bob" />
              <Plate />
            </div>
          </div>

          {/* Floating notification chips */}
          <div className="animate-chip absolute right-1 top-20 hidden w-[160px] rounded-2xl border border-sand-200 bg-white p-3 shadow-lg sm:block sm:-right-20 sm:top-[4.75rem] sm:w-[180px] lg:-right-9">
            <p className="font-mono text-[10px] font-semibold tracking-wide text-forest">● KOT SENT</p>
            <p className="mt-0.5 text-[13px] font-semibold text-ink">Kitchen got it in 2 sec</p>
          </div>
          <div className="animate-chip absolute top-[42%] hidden w-[180px] rounded-2xl border border-sand-200 bg-white p-3 shadow-lg sm:block sm:-right-8" style={{ animationDelay: "0.25s" }}>
            <p className="font-mono text-[10px] font-semibold tracking-wide text-alert">
              ALERT · MANSAROVAR
            </p>
            <p className="mt-0.5 text-[13px] font-semibold text-ink">Galla ₹1,240 short</p>
          </div>
          <div className="animate-chip absolute bottom-4 right-1 w-[170px] rounded-2xl bg-forest p-3 text-cream-100 shadow-lg sm:-right-6 sm:bottom-6 sm:w-[190px]" style={{ animationDelay: "0.5s" }}>
            <p className="font-mono text-[10px] tracking-wide text-cream-100/70">
              10:00 PM · WHATSAPP
            </p>
            <p className="mt-0.5 text-[13px] font-semibold">5 outlets · ₹1,84,320 today</p>
          </div>
        </div>
      </div>
    </section>
  );
}
