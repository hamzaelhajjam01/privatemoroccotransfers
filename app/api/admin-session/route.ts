import { NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_DAYS, makeSession, sameText, staffPassword } from "@/lib/admin-session";

/** Staff sign-in (POST) and sign-out (DELETE) for the quote maker. */

/** 5 wrong passwords per visitor per 15 minutes, then a pause. Per server process. */
const fails = new Map<string, number[]>();
const WINDOW = 15 * 60_000;
const MAX_FAILS = 5;
/** Site-wide cap too, because the visitor address header can be faked. */
const MAX_FAILS_ALL = 30;
let allFails: number[] = [];
const ipOf = (req: Request) => (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "local";

function sameSite(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!sameSite(req)) return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  const secret = staffPassword();
  if (!secret) return NextResponse.json({ ok: false, error: "not_set_up" }, { status: 503 });

  const ip = ipOf(req);
  const now = Date.now();
  const recent = (fails.get(ip) || []).filter((t) => now - t < WINDOW);
  allFails = allFails.filter((t) => now - t < WINDOW);
  if (allFails.length >= MAX_FAILS_ALL) {
    const wait = Math.ceil((WINDOW - (now - allFails[0])) / 60_000);
    return NextResponse.json({ ok: false, error: "locked", minutes: wait }, { status: 429 });
  }
  if (recent.length >= MAX_FAILS) {
    const wait = Math.ceil((WINDOW - (now - recent[0])) / 60_000);
    return NextResponse.json({ ok: false, error: "locked", minutes: wait }, { status: 429 });
  }

  let body: { password?: unknown; remember?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    /* empty body: wrong password */
  }
  const given = typeof body.password === "string" ? body.password : "";
  if (!sameText(given, secret)) {
    recent.push(now);
    fails.set(ip, recent);
    allFails.push(now);
    if (fails.size > 5000) for (const [k, v] of fails) if (!v.some((t) => now - t < WINDOW)) fails.delete(k);
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return NextResponse.json({ ok: false, error: "wrong", left: MAX_FAILS - recent.length }, { status: 401 });
  }

  fails.delete(ip);
  const remember = body.remember !== false;
  const days = remember ? SESSION_DAYS : 1;
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await makeSession(secret, days), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: days * 86400 } : {}),
  });
  return res;
}

export async function DELETE(req: Request) {
  if (!sameSite(req)) return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
