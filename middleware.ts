import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const { pathname, searchParams } = url;

  if (pathname.startsWith("/_next") || pathname.startsWith("/static")) {
    return NextResponse.next();
  }

  const tokenParam =
    searchParams.get("token") || searchParams.get("accessToken");
  // Only process token if not already on the callback page
  if (tokenParam && pathname !== "/login/google/callback") {
    const resUrl = url.clone();
    resUrl.pathname = "/login/google/callback";
    resUrl.search = "";
    resUrl.searchParams.set("token", tokenParam);
    return NextResponse.redirect(resUrl);
  }

  const isPrivate = pathname.startsWith("/profile");
  const cookieToken = req.cookies.get("accessToken")?.value || "";

  if (isPrivate && !cookieToken) {
    const loginUrl = url.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("redirect", `${pathname}${url.search}`);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/(.*)"],
};
