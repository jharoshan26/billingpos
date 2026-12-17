import { randomUUID } from "node:crypto";
import type { Lead, LeadInput } from "./schema";
import type { LeadSink, SinkOutcome } from "./types";
import { ExcelSink } from "./excel-sink";
import { EmailSink } from "./email-sink";
import { CrmSink } from "./crm-sink";

/**
 * Registered lead sinks, in priority order. The Excel sink is the source of
 * truth; email and CRM are notifications/integrations. Add a sink here to
 * route leads to a new destination — nothing upstream changes.
 */
const SINKS: LeadSink[] = [new ExcelSink(), new EmailSink(), new CrmSink()];

/** The sink whose failure should fail the whole submission (persistence). */
const CRITICAL_SINKS = new Set(["excel"]);

export interface ProcessResult {
  lead: Lead;
  outcomes: SinkOutcome[];
}

export function buildLead(
  input: LeadInput,
  meta: { source: string; ip?: string; userAgent?: string },
): Lead {
  return {
    name: input.name,
    email: input.email,
    phoneCountryCode: input.phoneCountryCode,
    phone: input.phone,
    city: input.city,
    pincode: input.pincode,
    restaurantName: input.restaurantName,
    outlets: input.outlets,
    role: input.role,
    id: randomUUID(),
    submittedAt: new Date().toISOString(),
    source: meta.source,
    ip: meta.ip,
    userAgent: meta.userAgent,
  };
}

/**
 * Fan the lead out to every enabled sink. A disabled sink is skipped.
 * A failing non-critical sink is logged and reported but does not fail the
 * request. A failing critical sink (Excel) throws.
 */
export async function processLead(lead: Lead): Promise<ProcessResult> {
  const outcomes: SinkOutcome[] = [];

  for (const sink of SINKS) {
    if (!sink.enabled()) {
      outcomes.push({ name: sink.name, status: "skipped" });
      continue;
    }
    try {
      await sink.send(lead);
      outcomes.push({ name: sink.name, status: "ok" });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`[leads] sink "${sink.name}" failed: ${message}`);
      outcomes.push({ name: sink.name, status: "error", error: message });
      if (CRITICAL_SINKS.has(sink.name)) {
        throw new Error(`Could not save lead (${sink.name}): ${message}`);
      }
    }
  }

  return { lead, outcomes };
}
