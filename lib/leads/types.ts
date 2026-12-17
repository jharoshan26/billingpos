import type { Lead } from "./schema";

/**
 * A LeadSink is any destination a captured lead is routed to:
 * the Excel workbook, an email notification, or a CRM (Zoho / HubSpot).
 *
 * To add a new destination (e.g. HubSpot), implement this interface and
 * register it in `lib/leads/index.ts` — the form UI and API route never change.
 */
export interface LeadSink {
  /** Stable identifier used in logs, e.g. "excel", "email", "zoho". */
  readonly name: string;

  /**
   * Whether this sink is configured/active. A disabled sink is skipped
   * (not an error) — e.g. the email sink when no SMTP host is set.
   */
  enabled(): boolean;

  /** Deliver the lead. Throw to signal failure. */
  send(lead: Lead): Promise<void>;
}

export type SinkOutcome =
  | { name: string; status: "ok" }
  | { name: string; status: "skipped" }
  | { name: string; status: "error"; error: string };

export type { Lead };
