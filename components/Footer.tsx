import { Logo, IconPhone, IconMail, IconLinkedIn, IconInstagram, IconYouTube, IconFacebook, IconChevron } from "./icons";

const COLUMNS: { title: string; links: string[] }[] = [
  { title: "Product", links: ["Billing & POS", "Kitchen display", "Stock & recipes", "Waiter app", "Pricing"] },
  { title: "Outlet types", links: ["Cafés & chai", "QSR", "Cloud kitchens", "Fine dine", "Large chains"] },
  { title: "Company", links: ["About us", "How it works", "FAQ", "Contact"] },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-forest-950 text-cream-100/80">
      <div className="shell py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <Logo />
              <span className="font-display text-xl font-extrabold text-cream-100">Pakad</span>
            </div>
            <p className="mt-4 font-display text-[15px] font-bold text-cream-100">
              Pakad Technologies Pvt. Ltd.
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-cream-100/60">
              C-Scheme, Ashok Marg
              <br />
              Jaipur, Rajasthan · 302001
            </p>
            <div className="mt-5 flex gap-2.5">
              {[IconLinkedIn, IconInstagram, IconYouTube, IconFacebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-cream-100/10 text-cream-100 transition-colors hover:bg-cream-100/20"
                  aria-label="Social link"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          <div className="grid gap-8 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream-100/50">
                  {c.title}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-[14px] text-cream-100/75 transition-colors hover:text-cream-100">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-cream-100/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 text-[14px]">
            <a href="tel:+919079257275" className="flex items-center gap-2 font-semibold text-cream-100">
              <IconPhone size={16} />
              +91 90792 57275
            </a>
            <a href="mailto:hello@pakad.in" className="flex items-center gap-2 text-cream-100/75">
              <IconMail size={16} />
              hello@pakad.in
            </a>
          </div>
          <a href="#contact" className="btn-light w-fit">Take a free demo</a>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-cream-100/10 pt-6 text-[12.5px] text-cream-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Pakad. Made in Jaipur, India.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {["Privacy", "Terms", "Cancellation & refund", "Security", "Cookie settings"].map((l) => (
              <a key={l} href="#" className="transition-colors hover:text-cream-100">
                {l}
              </a>
            ))}
          </div>
          <a href="#top" className="flex items-center gap-1 text-cream-100/70 hover:text-cream-100">
            Back to top
            <IconChevron size={14} className="rotate-180" />
          </a>
        </div>
      </div>
    </footer>
  );
}
