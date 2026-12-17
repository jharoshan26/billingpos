import nodemailer from "nodemailer";

/**
 * Pluggable mail provider.
 *
 * Today only SMTP (nodemailer) is wired up, selected when SMTP_HOST is set.
 * To add Resend / SendGrid later, implement `Mailer` and branch in
 * `getMailer()` on an env flag (e.g. MAIL_PROVIDER) — nothing else changes.
 */

export interface MailMessage {
  to: string;
  from: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}

export interface Mailer {
  readonly name: string;
  send(msg: MailMessage): Promise<void>;
}

/** No-op provider used when email isn't configured — logs and moves on. */
class LogMailer implements Mailer {
  readonly name = "log";
  async send(msg: MailMessage): Promise<void> {
    console.warn(
      `[mailer] email not configured (set SMTP_HOST). Would send "${msg.subject}" to ${msg.to}.`,
    );
  }
}

class SmtpMailer implements Mailer {
  readonly name = "smtp";
  private transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: (process.env.SMTP_SECURE ?? "true") === "true",
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
  });

  async send(msg: MailMessage): Promise<void> {
    await this.transport.sendMail({
      to: msg.to,
      from: msg.from,
      subject: msg.subject,
      text: msg.text,
      html: msg.html,
      replyTo: msg.replyTo,
    });
  }
}

let cached: Mailer | null = null;

export function getMailer(): Mailer {
  if (cached) return cached;
  cached = process.env.SMTP_HOST ? new SmtpMailer() : new LogMailer();
  return cached;
}

/** For tests: reset the memoised provider. */
export function _resetMailer(): void {
  cached = null;
}
