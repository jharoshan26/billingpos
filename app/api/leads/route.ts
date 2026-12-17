import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/leads/schema";
import { buildLead, processLead } from "@/lib/leads";

export const runtime = "nodejs"; // exceljs + nodemailer need Node, not Edge

export async function POST(request: Request): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  // Honeypot: silently accept bot submissions without processing them.
  if (parsed.data.company_website) {
    return NextResponse.json({ ok: true });
  }

  const lead = buildLead(parsed.data, {
    source: "website:home-demo-form",
    ip:
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      undefined,
    userAgent: request.headers.get("user-agent") || undefined,
  });

  try {
    const { outcomes } = await processLead(lead);
    return NextResponse.json({ ok: true, id: lead.id, outcomes });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error.";
    console.error("[api/leads] failed:", message);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Sorry — we couldn't save your request. Please try again or call 90792 57275.",
      },
      { status: 500 },
    );
  }
}
