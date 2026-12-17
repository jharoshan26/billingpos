import type { Lead } from "./schema";
import type { LeadSink } from "./types";
import { getMailer } from "../mailer";

/**
 * Email sink — sends a "new demo request" notification to the team.
 * Best-effort: if the mailer is the no-op LogMailer (SMTP not configured),
 * this still "succeeds" (it just logs), so a submission never fails on email.
 */
export class EmailSink implements LeadSink {
  readonly name = "email";

  enabled(): boolean {
    // Always enabled; the underlying mailer decides whether it actually sends.
    return true;
  }

  async send(lead: Lead): Promise<void> {
    const to = process.env.LEAD_NOTIFY_TO || "alerts@yourdomain.com";
    const from =
      process.env.LEAD_NOTIFY_FROM || "Pakad Website <no-reply@pakad.example>";

    const lines = [
      `New demo request from the Pakad website`,
      ``,
      `Name:        ${lead.name}`,
      `Email:       ${lead.email}`,
      `Phone:       ${lead.phoneCountryCode} ${lead.phone}`,
      `City:        ${lead.city}  (${lead.pincode})`,
      `Restaurant:  ${lead.restaurantName}`,
      `Outlets:     ${lead.outlets}`,
      `Role:        ${lead.role}`,
      ``,
      `Submitted:   ${lead.submittedAt}`,
      `Lead ID:     ${lead.id}`,
      `Source:      ${lead.source}`,
    ];

    const html = `
      <div style="font-family:system-ui,sans-serif;color:#1C2B22;max-width:560px">
        <h2 style="margin:0 0 4px;color:#1F4D3A">New demo request</h2>
        <p style="margin:0 0 16px;color:#6B4FA0;font-weight:600">${lead.restaurantName} · ${lead.city}</p>
        <table style="border-collapse:collapse;font-size:14px">
          ${[
            ["Name", lead.name],
            ["Email", lead.email],
            ["Phone", `${lead.phoneCountryCode} ${lead.phone}`],
            ["City", `${lead.city} (${lead.pincode})`],
            ["Restaurant", lead.restaurantName],
            ["Outlets", lead.outlets],
            ["Role", lead.role],
          ]
            .map(
              ([k, v]) =>
                `<tr><td style="padding:4px 16px 4px 0;color:#6b7b70">${k}</td><td style="padding:4px 0;font-weight:600">${escapeHtml(
                  v,
                )}</td></tr>`,
            )
            .join("")}
        </table>
        <p style="margin:16px 0 0;font-size:12px;color:#9aa69e">
          ${lead.submittedAt} · ${lead.id} · ${lead.source}
        </p>
      </div>`;

    await getMailer().send({
      to,
      from,
      replyTo: lead.email,
      subject: `New Pakad demo request — ${lead.restaurantName} (${lead.city})`,
      text: lines.join("\n"),
      html,
    });
  }
}

function escapeHtml(s: string): string {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c] as string,
  );
}
