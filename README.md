# Pakad — marketing website

Marketing site for **Pakad**, a billing & POS product for restaurants and food
chains, with a lead-capture backend. Submitting the "Book a free demo" form:

1. **Saves the lead** to an Excel workbook (`data/leads.xlsx`) — the source of truth.
2. **Emails a notification** to the team (SMTP, pluggable provider).
3. Is **CRM-ready** — leads can also be routed to Zoho CRM or HubSpot by flipping
   an env flag, with no UI changes.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**. Fonts (Sora,
Plus Jakarta Sans, JetBrains Mono) are self-hosted via `next/font`; all
illustrations are inline SVG. No external image/CDN dependencies at runtime.

---

## Local development

Requirements: **Node 18+** (or Bun). Install deps and run the dev server:

```bash
bun install        # or: npm install
bun run dev        # or: npm run dev
```

Open <http://localhost:3100>.

Other scripts:

```bash
bun run build      # production build
bun run start      # run the production build (port 3100)
```

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in values there. **`.env.local` is
gitignored — never commit real secrets.** The site runs with *no* variables set:
a submission still saves to Excel, and the email step logs a warning instead of
crashing. Configure these when you're ready to send real emails / push to a CRM.

| Variable | Purpose | Default |
| --- | --- | --- |
| `LEADS_XLSX_PATH` | Where leads are written | `./data/leads.xlsx` |
| `LEAD_NOTIFY_TO` | Who gets the notification email | `alerts@yourdomain.com` |
| `LEAD_NOTIFY_FROM` | From address on the notification | `Pakad Website <no-reply@pakad.example>` |
| `SMTP_HOST` | SMTP server. **Empty = email disabled** (logs instead) | *(empty)* |
| `SMTP_PORT` | SMTP port | `465` |
| `SMTP_SECURE` | `true` for TLS (port 465) | `true` |
| `SMTP_USER` / `SMTP_PASS` | SMTP credentials | *(empty)* |
| `CRM_PROVIDER` | `zoho` or `hubspot` to enable the CRM sink | *(empty / off)* |
| `ZOHO_ACCESS_TOKEN`, `ZOHO_API_DOMAIN` | Zoho credentials | — |
| `HUBSPOT_ACCESS_TOKEN` | HubSpot private-app token | — |

### Email with a Gmail App Password (quick start)

1. Enable 2-Step Verification on the Google account.
2. Create an **App Password** (Google Account → Security → App passwords).
3. In `.env.local`:

   ```ini
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=youraddress@gmail.com
   SMTP_PASS=the-16-char-app-password
   LEAD_NOTIFY_TO=alerts@yourdomain.com
   LEAD_NOTIFY_FROM="Pakad Website <youraddress@gmail.com>"
   ```

4. Restart `bun run dev`. The next submission emails `LEAD_NOTIFY_TO`.

> **Where credentials go:** only in `.env.local` (local) or your host's
> environment-variable settings (production). Never in source, never committed.

---

## How a lead is processed

```
Demo form (components/DemoForm.tsx)
        │  POST /api/leads  (JSON, validated with the shared Zod schema)
        ▼
app/api/leads/route.ts  →  buildLead()  →  processLead()
        │
        ├─ ExcelSink   (lib/leads/excel-sink.ts)  — always on, source of truth
        ├─ EmailSink   (lib/leads/email-sink.ts)  — SMTP via lib/mailer, best-effort
        └─ CrmSink     (lib/leads/crm-sink.ts)    — off unless CRM_PROVIDER is set
```

- The **Excel** sink is critical: if it fails, the request returns `500`.
- The **email** and **CRM** sinks are best-effort: a failure is logged but the
  submission still succeeds (the lead is already saved).
- Validation (`lib/leads/schema.ts`) is the single source of truth, shared by the
  client form and the API route. A honeypot field silently drops bots.

### Captured spreadsheet

`data/leads.xlsx` (sheet **Leads**) — one row per submission with: submitted-at,
lead id, name, email, phone, city, pincode, restaurant, outlets, role, source.
The file is gitignored (it holds personal data).

---

## Adding a CRM (Zoho / HubSpot) later

The seam is **`lib/leads/crm-sink.ts`** — currently a documented stub that logs
the exact payload it would send (so enabling it is safe without real creds).

To go live:

1. Set `CRM_PROVIDER=zoho` (or `hubspot`) and the matching token(s) in `.env.local`.
2. In `crm-sink.ts`, replace the `console.info(...)` in `send()` with a real
   `fetch()` to the provider's REST API (field mappings and endpoints are
   documented at the top of the file).
3. That's it — the form UI, API route and other sinks don't change.

To add a *different* destination (Slack, a webhook, Google Sheets…), implement the
`LeadSink` interface (`lib/leads/types.ts`) and register it in the `SINKS` array in
`lib/leads/index.ts`.

---

## Project structure

```
app/
  layout.tsx            fonts + metadata
  page.tsx              assembles the home page sections
  globals.css           Tailwind + ported animations
  api/leads/route.ts    POST /api/leads
components/              one file per section + icons.tsx, illustrations.tsx
lib/
  leads/                schema, types, index (processLead), excel/email/crm sinks
  mailer/               pluggable mail provider (SMTP today)
data/                   leads.xlsx is written here at runtime (gitignored)
.env.example            documented env vars
```

---

## Notes

- Copy and visuals reproduce the Pakad home-page design; bracketed placeholders
  from the export were filled with sensible defaults (company name, address,
  public email `hello@pakad.in`, founder blurb, trial terms) — adjust in the
  relevant component.
- The public email shown in the footer (`hello@pakad.in`) is a placeholder and is
  **not** the private notification address; the notification recipient lives only
  in `LEAD_NOTIFY_TO`.
- `prefers-reduced-motion` is respected — looping animations are disabled for
  users who ask for reduced motion.
