import { after, NextResponse } from "next/server";
import { sameText } from "@/lib/admin-session";
import { autoReplyMode, processInbox } from "@/lib/inbox";

/**
 * Hostinger Mail calls this address when an email arrives in contact@ ("message.received").
 * It proves itself with the webhook secret; the content of the call is ignored, because
 * lib/inbox reads the mailbox itself. We answer at once and do the work afterwards.
 */
export async function POST(req: Request) {
  const secret = process.env.MAIL_WEBHOOK_SECRET || "";
  const given = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!secret || !sameText(given, secret)) return NextResponse.json({ ok: false }, { status: 401 });
  const mode = autoReplyMode();
  if (mode !== "off") after(processInbox);
  return NextResponse.json({ ok: true, mode });
}
