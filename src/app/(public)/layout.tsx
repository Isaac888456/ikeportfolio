import { getSettings } from "@/lib/data/settings";
import { getAdminSession } from "@/lib/auth-guard";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { MaintenanceScreen } from "@/components/maintenance-screen";
import { SkipLink } from "@/components/skip-link";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Maintenance mode hides the public site from visitors, but a signed-in
  // admin can still browse it to verify changes.
  const [settings, session] = await Promise.all([
    getSettings().catch(() => null),
    getAdminSession().catch(() => null),
  ]);

  if (settings?.maintenanceMode && !session) {
    return <MaintenanceScreen />;
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <AnalyticsTracker />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
