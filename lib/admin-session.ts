/**
 * Staff sign-in for /admin pages (quote maker).
 * The session cookie holds an expiry time signed with ADMIN_QUOTE_PASSWORD (HMAC-SHA256),
 * so nothing is stored on the server, and changing the password signs everyone out.
 */
export const SESSION_COOKIE = "pmt_staff";
export const SESSION_DAYS = 30;

const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer) =>
  Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function sign(text: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", key, enc.encode(`pmt-staff:${text}`)));
}

/** Compares two strings without stopping at the first difference. */
export function sameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const staffPassword = () => process.env.ADMIN_QUOTE_PASSWORD || "";

export async function makeSession(secret: string, days = SESSION_DAYS): Promise<string> {
  const exp = String(Date.now() + days * 86400000);
  return `${exp}.${await sign(exp, secret)}`;
}

export async function validSession(token: string | undefined, secret: string): Promise<boolean> {
  if (!token || !secret) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return sameText(sig, await sign(exp, secret));
}
