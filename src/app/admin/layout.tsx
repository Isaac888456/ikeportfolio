import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/auth-guard";
import { getUnreadCount } from "@/lib/data/messages";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { SignOutButton } from "@/components/sign-out-button";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/login");

  const unread = await getUnreadCount();

  return (
    <div className="min-h-dvh md:flex">
      <AdminSidebar unread={unread} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="hidden items-center justify-between border-b border-border px-8 py-3 md:flex">
          <span className="text-sm text-muted-foreground">
            Signed in as{" "}
            <span className="font-medium text-foreground">
              {session.user?.email}
            </span>
          </span>
          <SignOutButton />
        </header>

        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
