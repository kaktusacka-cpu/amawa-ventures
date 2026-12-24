import "server-only";

type Email = { subject: string; text: string; replyTo: string };

export type SendResult = "sent" | "not-configured" | "failed";

/**
 * Sends the messages of the two forms to the Amawa inbox with Resend.
 * Without RESEND_API_KEY and FORMS_FROM_EMAIL nothing is sent, and the forms
 * offer to open the visitor's own email app instead.
 */
export async function sendEmail({ subject, text, replyTo }: Email): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM_EMAIL;
  const to = process.env.FORMS_TO_EMAIL || "info@amawaventures.com";
  if (!key || !from) return "not-configured";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, text }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (response.ok) return "sent";
    console.error("Form email was not accepted:", response.status);
  } catch (error) {
    console.error("Form email failed:", error instanceof Error ? error.name : "unknown error");
  }
  return "failed";
}
