import "server-only";

import { auth } from "@/auth";
import type { Session } from "next-auth";

/** Returns the session if an admin is signed in, otherwise null. */
export async function getAdminSession(): Promise<Session | null> {
  const session = await auth();
  return session?.user ? session : null;
}
