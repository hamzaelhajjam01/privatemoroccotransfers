import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, staffPassword, validSession } from "@/lib/admin-session";

/**
 * Staff pages (/admin/...): signed-in staff only. Everyone else goes to /admin/login.
 * Sign-in is handled by app/api/admin-session/route.ts. Never indexed, never cached.
 */
function noIndex(res: NextResponse) {
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const signedIn = await validSession(req.cookies.get(SESSION_COOKIE)?.value, staffPassword());

  if (pathname === "/admin/login") {
    // Already signed in: go straight to the quote maker.
    if (signedIn) return noIndex(NextResponse.redirect(new URL("/admin/quote", req.url)));
    return noIndex(NextResponse.next());
  }
  if (!signedIn) {
    const url = new URL("/admin/login", req.url);
    if (pathname !== "/admin" && pathname !== "/admin/") url.searchParams.set("next", pathname + search);
    return noIndex(NextResponse.redirect(url));
  }
  if (pathname === "/admin" || pathname === "/admin/") return noIndex(NextResponse.redirect(new URL("/admin/quote", req.url)));
  return noIndex(NextResponse.next());
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
