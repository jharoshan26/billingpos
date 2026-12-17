import path from "node:path";
import fs from "node:fs/promises";
import ExcelJS from "exceljs";
import type { Lead } from "./schema";
import type { LeadSink } from "./types";

/**
 * Excel sink — the source of truth. Appends each lead as a row to an .xlsx
 * workbook, creating the file (with a styled header) on first write.
 *
 * A tiny in-process queue serialises writes so two near-simultaneous
 * submissions can't clobber the file (read-modify-write race).
 */

const COLUMNS: { header: string; key: keyof Row; width: number }[] = [
  { header: "Submitted At", key: "submittedAt", width: 22 },
  { header: "Lead ID", key: "id", width: 24 },
  { header: "Name", key: "name", width: 22 },
  { header: "Email", key: "email", width: 28 },
  { header: "Phone", key: "phone", width: 18 },
  { header: "City", key: "city", width: 16 },
  { header: "Pincode", key: "pincode", width: 12 },
  { header: "Restaurant", key: "restaurantName", width: 24 },
  { header: "Outlets", key: "outlets", width: 14 },
  { header: "Role", key: "role", width: 20 },
  { header: "Source", key: "source", width: 24 },
];

interface Row {
  submittedAt: string;
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  pincode: string;
  restaurantName: string;
  outlets: string;
  role: string;
  source: string;
}

function resolvePath(): string {
  const p = process.env.LEADS_XLSX_PATH || "./data/leads.xlsx";
  return path.isAbsolute(p) ? p : path.join(process.cwd(), p);
}

// Simple promise chain to serialise concurrent writes.
let writeChain: Promise<void> = Promise.resolve();

export class ExcelSink implements LeadSink {
  readonly name = "excel";

  enabled(): boolean {
    // Serverless hosts (e.g. Vercel) have a read-only filesystem, so the
    // workbook can't be persisted there — skip it and let email/CRM deliver
    // the lead. Locally and on a normal server it stays the primary record.
    return !process.env.VERCEL;
  }

  async send(lead: Lead): Promise<void> {
    const run = writeChain.then(() => this.append(lead));
    // Keep the chain alive even if this write fails.
    writeChain = run.catch(() => undefined);
    return run;
  }

  private async append(lead: Lead): Promise<void> {
    const filePath = resolvePath();
    await fs.mkdir(path.dirname(filePath), { recursive: true });

    const workbook = new ExcelJS.Workbook();
    let sheet: ExcelJS.Worksheet;

    const exists = await fs
      .access(filePath)
      .then(() => true)
      .catch(() => false);

    if (exists) {
      await workbook.xlsx.readFile(filePath);
      sheet = workbook.getWorksheet("Leads") ?? workbook.addWorksheet("Leads");
    } else {
      sheet = workbook.addWorksheet("Leads", {
        views: [{ state: "frozen", ySplit: 1 }],
      });
    }

    if (sheet.rowCount === 0 || !sheet.getRow(1).getCell(1).value) {
      sheet.columns = COLUMNS;
      const header = sheet.getRow(1);
      header.font = { bold: true, color: { argb: "FFF5ECDA" } };
      header.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF1F4D3A" },
      };
      header.alignment = { vertical: "middle" };
      header.height = 20;
    } else {
      // Ensure keys are set so addRow({...}) maps correctly on an existing file.
      sheet.columns = COLUMNS;
    }

    const row: Row = {
      submittedAt: lead.submittedAt,
      id: lead.id,
      name: lead.name,
      email: lead.email,
      phone: `${lead.phoneCountryCode} ${lead.phone}`,
      city: lead.city,
      pincode: lead.pincode,
      restaurantName: lead.restaurantName,
      outlets: lead.outlets,
      role: lead.role,
      source: lead.source,
    };

    sheet.addRow(row).commit();
    await workbook.xlsx.writeFile(filePath);
  }
}
