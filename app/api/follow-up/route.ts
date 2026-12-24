import { Resend } from "resend";
import { validCancel } from "@/lib/email/follow-up";
import { esc } from "@/lib/email/templates/escape";

/**
 * "Client already booked: don't send the reminder", opened from the lead alert email.
 * GET only shows a button, because mail apps open links by themselves to scan them; POST cancels.
 */
const page = (body: string, status = 200) =>
  new Response(
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Quote reminder</title></head><body style="font-family:system-ui,sans-serif;max-width:440px;margin:48px auto;padding:0 20px;line-height:1.6;color:#1f1f1f;">${body}</body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Referrer-Policy": "no-referrer" } },
  );

const badLink = () => page("<h1>This link isn't valid</h1><p>Open it again from the lead email.</p>", 403);

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const id = q.get("id") || "";
  const sig = q.get("sig") || "";
  if (!validCancel(id, sig)) return badLink();
  return page(
    `<h1>Stop the reminder?</h1><p>The client gets one reminder email 24 hours after the quote. Stop it if they have already booked or don't want it.</p><form method="post" action="/api/follow-up"><input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="sig" value="${esc(sig)}"><button style="background:#d6b67e;border:0;padding:14px 22px;font-size:16px;font-weight:700;cursor:pointer;">Don't send the reminder</button></form>`,
  );
}

export async function POST(req: Request) {
  const f = await req.formData().catch(() => null);
  const id = String(f?.get("id") || "");
  if (!validCancel(id, String(f?.get("sig") || ""))) return badLink();
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.cancel(id);
  if (error) {
    console.warn("[follow-up] Cancel from the lead alert failed:", error.message);
    return page("<h1>The reminder wasn't stopped</h1><p>It may already have been sent or stopped. You can check it in Resend, under Emails.</p>", 409);
  }
  return page("<h1>Reminder stopped</h1><p>The client won't get the reminder email.</p>");
}
