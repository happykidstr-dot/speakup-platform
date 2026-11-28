/**
 * Transactional Email Dispatcher (Double Opt-In & Safeguarding Officer Notifications)
 * Supports EU-compliant HTTP email providers (Resend / Brevo / Custom Webhook) via env vars:
 * - SPEAKUP_EMAIL_API_URL (default: https://api.resend.com/emails)
 * - SPEAKUP_EMAIL_API_KEY
 * - SPEAKUP_EMAIL_FROM (default: SpeakUP against Hate <no-reply@speakupagainsthate.eu>)
 */

export interface MailDispatchResult {
  delivered: boolean;
  mode: "provider_api" | "local_simulated";
  previewUrl?: string;
}

async function sendTransactionalEmail(to: string, subject: string, html: string): Promise<MailDispatchResult> {
  const apiKey = process.env.SPEAKUP_EMAIL_API_KEY;
  const apiUrl = process.env.SPEAKUP_EMAIL_API_URL || "https://api.resend.com/emails";
  const from = process.env.SPEAKUP_EMAIL_FROM || "SpeakUP against Hate <no-reply@speakupagainsthate.eu>";

  if (!apiKey) {
    return { delivered: false, mode: "local_simulated" };
  }

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], subject, html }),
      signal: AbortSignal.timeout(8000),
    });
    return { delivered: res.ok, mode: "provider_api" };
  } catch {
    return { delivered: false, mode: "provider_api" };
  }
}

export async function sendNewsletterDoubleOptIn(
  email: string,
  locale: string,
  confirmUrl: string
): Promise<MailDispatchResult> {
  const subject = "Confirm your SpeakUP against Hate Newsletter subscription (GDPR Double Opt-In)";
  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:560px;line-height:1.6;color:#0f172a">
      <h2 style="color:#003399">SpeakUP against Hate — Confirm Subscription</h2>
      <p>You requested quarterly project updates in <strong>${locale.toUpperCase()}</strong> (CERV Project 101292799).</p>
      <p><a href="${confirmUrl}" style="display:inline-block;padding:10px 18px;background:#0d6efd;color:#ffffff;border-radius:999px;text-decoration:none;font-weight:700">Confirm My Subscription</a></p>
      <p style="font-size:12px;color:#64748b">If you did not request this email, simply ignore it — your address will not be activated.</p>
    </div>
  `;
  const result = await sendTransactionalEmail(email, subject, html);
  return { ...result, previewUrl: confirmUrl };
}

export async function sendSafeguardingAlertEmail(
  recipientEmail: string,
  category: string,
  country: string
): Promise<MailDispatchResult> {
  const subject = `[SpeakUP Restricted Safeguarding Notice] New ${category} report (${country})`;
  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:560px;line-height:1.6;color:#0f172a">
      <h2 style="color:#059669">SpeakUP Restricted Safeguarding Queue Notification</h2>
      <p>A new non-emergency safeguarding notice (<strong>${category}</strong> · <strong>${country}</strong>) was submitted.</p>
      <p>Sign in to <strong>SpeakUP Admin Studio (/admin)</strong> with Coordinator / Safeguarding Officer permissions to review it securely.</p>
    </div>
  `;
  return sendTransactionalEmail(recipientEmail, subject, html);
}
