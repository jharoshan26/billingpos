import { IconLock, IconBell, IconKitchen, IconPeople, IconWifiOff } from "./icons";

function FeatureTile({
  icon,
  badge,
  title,
  body,
}: {
  icon: React.ReactNode;
  badge: string;
  title: string;
  body: string;
}) {
  return (
    <div className="interactive rounded-[22px] bg-forest-900/60 p-6 ring-1 ring-cream-100/10 hover:ring-cream-100/25">
      <span
        className="flex h-11 w-11 items-center justify-center rounded-xl"
        style={{ background: badge }}
      >
        {icon}
      </span>
      <h3 className="mt-4 font-display text-[19px] font-bold text-cream-100">{title}</h3>
      <p className="mt-2 text-[14px] leading-relaxed text-cream-100/70">{body}</p>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="bg-forest py-16 text-cream-100 sm:py-24">
      <div className="shell">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 className="h-display text-[clamp(1.9rem,4vw,3rem)] text-cream-100">
            From the counter to the kitchen to your phone.
          </h2>
          <p className="text-[16px] text-cream-100/70 lg:pb-2">
            Your cashier learns it in an hour. You see all of it from anywhere.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Billing — large cream card */}
          <div className="rounded-[22px] bg-cream-100 p-6 text-ink md:col-span-2">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-sm">
                <span className="eyebrow">Billing</span>
                <h3 className="h-display mt-2 text-[clamp(1.5rem,3vw,2rem)] text-ink">
                  Fast billing that keeps going when the internet doesn&apos;t.
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink/70">
                  UPI, cash or card. Offline bills are saved and sync on their own.
                </p>
              </div>
              {/* Offline mock */}
              <div className="w-full max-w-[220px] flex-none rounded-xl border border-sand bg-white p-3 shadow-sm">
                <div className="flex items-center gap-2 rounded-lg bg-gold/15 px-2.5 py-1.5 text-[11px] font-semibold text-[#9a6a1a]">
                  <IconWifiOff size={14} />
                  Offline · 3 bills saved
                </div>
                <div className="mt-2 space-y-1.5 font-mono text-[12px]">
                  {[
                    ["B2418", "₹230"],
                    ["B2419", "₹410"],
                    ["B2420", "₹90"],
                  ].map(([a, b]) => (
                    <div key={a} className="flex justify-between border-b border-dashed border-sand/70 pb-1 text-ink/70">
                      <span>{a}</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <FeatureTile
            icon={<IconLock size={22} className="text-grape" />}
            badge="#EADBF5"
            title="Bills nobody can delete"
            body="Every bill is locked. Cancelling needs a reason; big discounts need the manager's PIN."
          />
          <FeatureTile
            icon={<IconBell size={22} className="text-alert" />}
            badge="#F6DAD6"
            title="Alerts on your phone"
            body="Cancelled bills, free food and short cash reach you the same day."
          />
          <FeatureTile
            icon={<IconKitchen size={22} className="text-[#9a6a1a]" />}
            badge="#F6E6C4"
            title="Kitchen screen"
            body="Orders reach the kitchen in seconds. Late tickets turn red."
          />
          <FeatureTile
            icon={<IconPeople size={22} className="text-forest" />}
            badge="#CFE3D3"
            title="Staff and stock"
            body="Selfie check-in and upsell incentives. Every sale uses up its recipe, so stock counts itself."
          />
        </div>
      </div>
    </section>
  );
}
