export { auth as middleware } from "@/lib/auth";

export const config = {
  // Only run auth middleware on dashboard routes; everything else (marketing
  // pages, auth pages, API routes) handles its own checks.
  matcher: ["/dashboard/:path*"],
};
