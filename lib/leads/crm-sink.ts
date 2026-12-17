import type { Lead } from "./schema";
import type { LeadSink } from "./types";

/**
 * ───────────────────────────────────────────────────────────────────────────
 * CRM sink — the documented integration point for Zoho CRM / HubSpot.
 * ───────────────────────────────────────────────────────────────────────────
 *
 * Disabled by default. Set CRM_PROVIDER=zoho (or =hubspot) in .env.local and
 * provide the matching credentials to turn it on. The form UI, the API route
 * and the other sinks are untouched when you do.
 *
 * Each lead maps to a CRM "Lead"/"Contact" like so:
 *
 *   Pakad field      Zoho Leads module       HubSpot contact prop
 *   ───────────      ─────────────────       ────────────────────
 *   name           → Last_Name               firstname / lastname
 *   email          → Email                   email
 *   phone          → Phone                   phone
 *   city           → City                    city
 *   pincode        → Zip_Code                zip
 *   restaurantName → Company                 company
 *   outlets        → custom (Outlets)        num_outlets (custom)
 *   role           → Designation             jobtitle
 *   source         → Lead_Source             hs_lead_source
 *
 * Implementation notes:
 *  - Zoho: POST {ZOHO_API_DOMAIN}/crm/v5/Leads with
 *      Authorization: Zoho-oauthtoken {access token from the refresh-token flow}.
 *    Store a long-lived refresh token and exchange it for access tokens; do NOT
 *    hardcode tokens here — read them from env / a secrets manager.
 *  - HubSpot: POST https://api.hubapi.com/crm/v3/objects/contacts with
 *      Authorization: Bearer {HUBSPOT_ACCESS_TOKEN} (private-app token).
 *
 * The body below is intentionally a no-op stub that only logs the intended
 * call, so enabling the provider flag is safe without real credentials.
 */

type CrmProvider = "zoho" | "hubspot";

export class CrmSink implements LeadSink {
  readonly name = "crm";

  private provider(): CrmProvider | null {
    const p = (process.env.CRM_PROVIDER || "").toLowerCase();
    return p === "zoho" || p === "hubspot" ? p : null;
  }

  enabled(): boolean {
    return this.provider() !== null;
  }

  async send(lead: Lead): Promise<void> {
    const provider = this.provider();
    if (!provider) return;

    const payload = this.toCrmPayload(provider, lead);

    // TODO: replace this log with a real fetch() to the provider's REST API
    // using credentials from env. Kept as a stub so the seam is testable and
    // enabling CRM_PROVIDER never breaks a submission.
    console.info(
      `[crm:${provider}] would upsert lead ${lead.id}:`,
      JSON.stringify(payload),
    );
  }

  private toCrmPayload(provider: CrmProvider, lead: Lead): Record<string, unknown> {
    if (provider === "zoho") {
      return {
        Last_Name: lead.name,
        Email: lead.email,
        Phone: `${lead.phoneCountryCode} ${lead.phone}`,
        City: lead.city,
        Zip_Code: lead.pincode,
        Company: lead.restaurantName,
        Designation: lead.role,
        Lead_Source: lead.source,
        Description: `Outlets: ${lead.outlets}`,
      };
    }
    // hubspot
    const [firstname, ...rest] = lead.name.split(" ");
    return {
      properties: {
        firstname,
        lastname: rest.join(" ") || firstname,
        email: lead.email,
        phone: `${lead.phoneCountryCode} ${lead.phone}`,
        city: lead.city,
        zip: lead.pincode,
        company: lead.restaurantName,
        jobtitle: lead.role,
        hs_lead_source: lead.source,
      },
    };
  }
}
