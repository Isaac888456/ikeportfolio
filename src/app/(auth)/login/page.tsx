import type { Metadata } from "next";

import { Logo } from "@/components/logo";
import { LoginForm } from "@/components/layout/login-form";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Logo markOnly className="scale-110" />
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Admin sign in
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Restricted area. Authorized access only.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
