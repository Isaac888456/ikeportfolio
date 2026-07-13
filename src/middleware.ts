import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Middleware uses only the edge-safe config (no DB/bcrypt).
export default NextAuth(authConfig).auth;

export const config = {
  // Run on everything except static assets and image optimization.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
