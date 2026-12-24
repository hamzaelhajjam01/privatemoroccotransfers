import { Resend } from "resend";
import { generateQuoteEmailHtml, QuoteLeadData } from "./templates/quote-email";
import { generateAdminAlertHtml } from "./templates/admin-alert";
import { SUPPORT_EMAIL } from "@/lib/site";
import { cancelLink, scheduleFollowUp } from "./follow-up";

export type { QuoteLeadData };

/**
 * Sends the quote to the customer and a lead alert to the admin.
 * `ok` is true only when the customer's quote email was actually accepted by Resend,
 * so the form never tells a visitor "sent" when nothing went out.
 * Note: resend.emails.send() reports API errors in `error` instead of throwing.
 */
export async function processLead(lead: QuoteLeadData) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[email] RESEND_API_KEY is not set: quote email NOT sent. Lead:", JSON.stringify(lead));
    return { ok: false, reason: "not_configured" as const };
  }

  const resend = new Resend(apiKey);
  const fromEmail = process.env.RESEND_FROM_EMAIL || "Private Morocco Transfers <quotes@privatemoroccotransfers.com>";
  // Lead alerts go to every address in ADMIN_NOTIFICATION_EMAIL (comma-separated) plus the site mailbox.
  const adminEmails = Array.from(
    new Set(
      [...(process.env.ADMIN_NOTIFICATION_EMAIL || "").split(","), SUPPORT_EMAIL]
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean),
    ),
  );
  const audienceId = process.env.RESEND_AUDIENCE_ID || "4f0518d3-45e0-4331-ace2-70ea14e82457";

  const results: Record<string, unknown> = {};
  let customerSent = false;
  let adminSent = false;

  // 1. Send Luxury HTML Quote to Customer
  try {
    const routeName = lead.quote?.route || "Morocco Private Transfer";
    const priceText = lead.quote?.priceEUR ? ` (€${lead.quote.priceEUR})` : "";
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [lead.email],
      replyTo: SUPPORT_EMAIL,
      subject: `Your Quote: ${routeName}${priceText} — Private Morocco Transfers`,
      html: generateQuoteEmailHtml(lead),
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
    customerSent = true;
    results.customerEmailId = data?.id;
  } catch (err: unknown) {
    console.error("[email] Failed to send customer quote email:", err);
    results.customerEmailError = (err as Error)?.message || String(err);
  }

  // 2. Schedule the single reminder (24 h later). A failure here never affects the quote itself.
  let followUpId: string | undefined;
  if (customerSent) {
    try {
      followUpId = await scheduleFollowUp(resend, fromEmail, lead);
      results.followUpId = followUpId;
    } catch (err: unknown) {
      console.error("[email] Failed to schedule the reminder:", err);
    }
  }

  // 3. Send Lead Alert to Admin
  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: adminEmails,
      replyTo: lead.email,
      subject: `🔔 New Quote Lead: ${lead.name || "Traveler"} — ${lead.quote?.route || "Transfer"} (€${lead.quote?.priceEUR || 0})`,
      html: generateAdminAlertHtml(lead, followUpId ? cancelLink(followUpId) : undefined),
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
    adminSent = true;
    results.adminEmailId = data?.id;
  } catch (err: unknown) {
    console.error("[email] Failed to send admin alert email:", err);
    results.adminEmailError = (err as Error)?.message || String(err);
  }

  // If neither email went out, keep the lead in the server log so it isn't lost.
  if (!customerSent && !adminSent) {
    console.error("[email] No email sent for this lead:", JSON.stringify(lead));
  }

  // 4. Add to Resend Audience if marketing consent was granted
  if (lead.marketingConsent && audienceId) {
    try {
      const nameParts = (lead.name || "").trim().split(/\s+/);
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";

      const { error } = await resend.contacts.create({
        audienceId,
        email: lead.email,
        firstName,
        lastName,
        unsubscribed: false,
      });
      if (error) throw new Error(`${error.name}: ${error.message}`);
      results.audienceAdded = true;
    } catch (err: unknown) {
      // In Resend, if contact already exists it throws or returns error - log gracefully without failing the request
      console.warn("[email] Resend contact creation note:", (err as Error)?.message || err);
      results.audienceNote = (err as Error)?.message || String(err);
    }
  }

  return { ok: customerSent, adminSent, results };
}
