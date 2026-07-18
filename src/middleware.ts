import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Define protected routes (e.g., dashboard, settings)
  const isProtectedRoute = pathname.startsWith("/dashboard") || pathname.startsWith("/settings");
  
  // Define auth routes (e.g., login, register)
  const isAuthRoute = pathname.startsWith("/login") || pathname.startsWith("/register");

  // Check for session cookie. Better Auth uses "better-auth.session_token" by default
  const sessionToken = request.cookies.get("better-auth.session_token");

  // If trying to access a protected route without a session, redirect to login
  if (isProtectedRoute && !sessionToken) {
    const url = new URL("/login", request.url);
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }

  // If trying to access an auth route while already logged in, redirect to dashboard or intended page
  if (isAuthRoute && sessionToken) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
