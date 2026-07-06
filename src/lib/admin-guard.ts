import { auth } from "@/lib/auth";

/**
 * Confirms the current session belongs to an ADMIN.
 * Returns the session if authorized, or null if not — callers should
 * respond with 403 when this returns null. Always checked server-side;
 * never trust a client-supplied role flag.
 */
export async function requireAdmin() {
  const session = await auth();
  if ((session?.user as any)?.role !== "ADMIN") {
    return null;
  }
  return session;
}
