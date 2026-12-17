"use client";

import { useState } from "react";
import {
  leadSchema,
  PHONE_COUNTRY_CODES,
  OUTLET_BUCKETS,
  RESTAURANT_ROLES,
} from "@/lib/leads/schema";
import { DemoArt } from "./illustrations";
import { IconWhatsApp, IconPhone, IconCheck } from "./icons";

type Errors = Partial<Record<string, string>>;

const FIELD_BASE =
  "w-full rounded-xl border border-sand bg-cream-50 px-3.5 py-3 text-[15px] text-ink outline-none transition-colors focus:border-forest focus:bg-white";

// On the static (GitHub Pages) build there is no /api backend, so the form
// hands the lead off to WhatsApp instead of posting to the server.
const STATIC_SITE = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export default function DemoForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phoneCountryCode: "+91" as (typeof PHONE_COUNTRY_CODES)[number],
    phone: "",
    city: "",
    pincode: "",
    restaurantName: "",
    outlets: "1" as (typeof OUTLET_BUCKETS)[number],
    role: "" as (typeof RESTAURANT_ROLES)[number] | "",
    company_website: "", // honeypot
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");

    const parsed = leadSchema.safeParse(form);
    if (!parsed.success) {
      const fe = parsed.error.flatten().fieldErrors;
      const next: Errors = {};
      for (const [k, v] of Object.entries(fe)) if (v && v[0]) next[k] = v[0];
      setErrors(next);
      // Bring the first problem field into view and focus it.
      const firstKey = Object.keys(next)[0];
      if (firstKey) {
        const el = document.querySelector<HTMLElement>(
          `[name="${firstKey}"], [data-field="${firstKey}"]`
        );
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
        el?.focus({ preventScroll: true });
      }
      return;
    }

    setStatus("sending");

    // Static build: no server to receive the lead — open WhatsApp prefilled.
    if (STATIC_SITE) {
      const text =
        `Hi Pakad, I'd like a demo.\n` +
        `Name: ${form.name}\n` +
        `Phone: ${form.phoneCountryCode} ${form.phone}\n` +
        `Restaurant: ${form.restaurantName}\n` +
        `City: ${form.city}${form.pincode ? " " + form.pincode : ""}\n` +
        `Outlets: ${form.outlets}` +
        (form.role ? `\nRole: ${form.role}` : "");
      window.open(
        `https://wa.me/919079257275?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener"
      );
      setStatus("done");
      return;
    }

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) {
          const next: Errors = {};
          for (const [k, v] of Object.entries(data.fieldErrors as Record<string, string[]>))
            if (v && v[0]) next[k] = v[0];
          setErrors(next);
        }
        setServerError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("done");
    } catch {
      setServerError("Network error. Please try again or call 90792 57275.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-forest py-16 text-cream-100 sm:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        {/* Left */}
        <div>
          <span className="eyebrow !text-grape-100/90">Free · 30 minutes · no obligation</span>
          <h2 className="h-display mt-3 text-[clamp(2rem,4.5vw,3.2rem)]">Book a free demo.</h2>
          <p className="mt-4 max-w-md text-[16px] text-cream-100/75">
            See Pakad on a menu like yours, with one of the founders. We reply
            within one working day.
          </p>

          <div className="mt-6 max-w-sm">
            <DemoArt />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://wa.me/919079257275?text=Hi%20Pakad%2C%20I%20want%20a%20demo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-[#2a5f48] text-cream-100 hover:bg-[#357055]"
            >
              <IconWhatsApp size={18} />
              WhatsApp us
            </a>
            <a href="tel:+919079257275" className="btn-light">
              <IconPhone size={16} />
              Call 90792 57275
            </a>
          </div>
        </div>

        {/* Right — form card */}
        <div className="rounded-[26px] bg-white p-6 text-ink shadow-2xl sm:p-8">
          {status === "done" ? (
            <div className="flex min-h-[420px] animate-fadeup flex-col items-center justify-center text-center">
              <span className="pop grid h-16 w-16 place-items-center rounded-full bg-forest text-cream-100">
                <IconCheck size={30} />
              </span>
              <h3 className="h-display mt-5 text-2xl text-ink">
                {STATIC_SITE ? "Almost there 🎉" : "Demo booked 🎉"}
              </h3>
              <p className="mt-2 max-w-xs text-[15px] text-ink/70">
                {STATIC_SITE ? (
                  <>
                    Thanks, {form.name.split(" ")[0] || "there"}! We&apos;ve opened
                    WhatsApp with your details — tap send and we&apos;ll reply within
                    one working day.
                  </>
                ) : (
                  <>
                    Thanks, {form.name.split(" ")[0] || "there"}! We&apos;ll call you
                    from 90792 57275 within one working day.
                  </>
                )}
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h3 className="font-display text-2xl font-extrabold text-ink">
                Tell us about your restaurant
              </h3>
              <p className="mt-1 text-[13px] text-ink/55">Fields marked * are needed.</p>

              {/* honeypot */}
              <div className="absolute left-[-9999px]" aria-hidden="true">
                <label>
                  Company website
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company_website}
                    onChange={(e) => set("company_website", e.target.value)}
                  />
                </label>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Name *" error={errors.name}>
                  <input
                    name="name"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    className={FIELD_BASE}
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                  />
                </Field>
                <Field label="Email *" error={errors.email}>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    className={FIELD_BASE}
                    placeholder="you@restaurant.com"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                  />
                </Field>

                <Field label="Phone number *" error={errors.phone}>
                  <div className="flex gap-2">
                    <select
                      className="w-[84px] flex-none rounded-xl border border-sand bg-cream-50 px-2 py-3 text-[15px] text-ink outline-none transition-colors focus:border-forest focus:bg-white"
                      value={form.phoneCountryCode}
                      onChange={(e) =>
                        set("phoneCountryCode", e.target.value as typeof form.phoneCountryCode)
                      }
                      aria-label="Country code"
                    >
                      {PHONE_COUNTRY_CODES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <input
                      name="phone"
                      inputMode="tel"
                      autoComplete="tel-national"
                      aria-invalid={!!errors.phone}
                      className={`${FIELD_BASE} min-w-0 flex-1`}
                      placeholder="98xxx xxxxx"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                    />
                  </div>
                </Field>
                <Field label="City *" error={errors.city}>
                  <input
                    name="city"
                    autoComplete="address-level2"
                    aria-invalid={!!errors.city}
                    className={FIELD_BASE}
                    placeholder="Jaipur"
                    value={form.city}
                    onChange={(e) => set("city", e.target.value)}
                  />
                </Field>

                <Field label="Pincode *" error={errors.pincode}>
                  <input
                    name="pincode"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    aria-invalid={!!errors.pincode}
                    className={FIELD_BASE}
                    placeholder="302017"
                    value={form.pincode}
                    onChange={(e) => set("pincode", e.target.value)}
                  />
                </Field>
                <Field label="Restaurant name *" error={errors.restaurantName}>
                  <input
                    name="restaurantName"
                    autoComplete="organization"
                    aria-invalid={!!errors.restaurantName}
                    className={FIELD_BASE}
                    placeholder="Brand or outlet name"
                    value={form.restaurantName}
                    onChange={(e) => set("restaurantName", e.target.value)}
                  />
                </Field>
              </div>

              <div className="mt-4">
                <Field label="Number of outlets" error={errors.outlets}>
                  <select
                    name="outlets"
                    aria-invalid={!!errors.outlets}
                    className={FIELD_BASE}
                    value={form.outlets}
                    onChange={(e) => set("outlets", e.target.value as typeof form.outlets)}
                  >
                    {OUTLET_BUCKETS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="mt-4">
                <p className="mb-2 text-[13px] font-medium text-ink/70">
                  Your role at the restaurant *
                </p>
                <div data-field="role" className="flex flex-wrap gap-2">
                  {RESTAURANT_ROLES.map((r) => {
                    const on = form.role === r;
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => set("role", r)}
                        aria-pressed={on}
                        className={`rounded-full border px-4 py-2 text-[13.5px] font-medium transition-colors active:scale-95 ${
                          on
                            ? "border-forest bg-forest text-cream-100"
                            : errors.role
                              ? "border-alert bg-white text-ink"
                              : "border-sand bg-white text-ink hover:border-forest/40"
                        }`}
                      >
                        {r}
                      </button>
                    );
                  })}
                </div>
                {errors.role && <p className="mt-1.5 text-[12px] text-alert">{errors.role}</p>}
              </div>

              {serverError && (
                <p className="mt-4 rounded-lg bg-alert/10 px-3 py-2 text-[13px] text-alert">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <svg
                      className="h-[18px] w-[18px] animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    Booking…
                  </>
                ) : (
                  "Book my free demo"
                )}
              </button>
              <p className="mt-3 text-center text-[12.5px] text-ink/50">
                We&apos;ll call from 90792 57275. Your details stay with us.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink/70">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[12px] text-alert">{error}</span>}
    </label>
  );
}
