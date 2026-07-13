import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe configuration shared between middleware and the full auth setup.
 * It must NOT import anything that pulls in Node-only modules (mongoose,
 * bcrypt). Providers that need those are added in `auth.ts`.
 */
export const authConfig = {
  // Required on hosts other than Vercel (e.g. Render): trust the proxy's
  // forwarded host/proto headers so callback URLs resolve correctly.
  trustHost: true,
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    // Runs in middleware to gate access to protected areas.
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.startsWith("/admin");
      const isOnLogin = nextUrl.pathname.startsWith("/login");

      if (isOnAdmin) {
        return isLoggedIn; // redirected to signIn page when false
      }

      // Send already-authenticated users away from the login page.
      if (isOnLogin && isLoggedIn) {
        return Response.redirect(new URL("/admin", nextUrl));
      }

      return true;
    },
  },
  providers: [], // added in auth.ts
} satisfies NextAuthConfig;
