import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Only account/checkout/admin routes require sign-in. The storefront itself
 * is public — gating the whole shop behind /login (the previous behaviour)
 * meant first-time visitors never saw a single flower.
 *
 * NOTE: `petalnest_auth` is a demo cookie set by the login page. Replace
 * with a verified Firebase Auth session before launch.
 */
const PROTECTED_PREFIXES = ["/account", "/checkout", "/admin"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const hasAuth = request.cookies.get("petalnest_auth")?.value === "1";
  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (!hasAuth && isProtected) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (hasAuth && pathname === "/login") {
    const homeUrl = request.nextUrl.clone();
    homeUrl.pathname = "/";
    homeUrl.search = "";
    return NextResponse.redirect(homeUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
