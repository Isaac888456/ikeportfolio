import Link from "next/link";
import { Pencil } from "lucide-react";

import { getServices } from "@/lib/data/resume";
import { deleteService } from "@/app/actions/services";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { DynamicIcon } from "@/components/dynamic-icon";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Services" };

export default async function AdminServicesPage() {
  const services = await getServices();
  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Services" actionHref="/admin/services/new" actionLabel="New service" />
      {services.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">No services yet.</p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {services.map((s) => (
              <li key={s._id} className="flex items-center gap-4 p-4">
                <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">
                  <DynamicIcon name={s.icon} className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{s.title}</p>
                  <p className="truncate text-sm text-muted-foreground">{s.description}</p>
                </div>
                <Button asChild variant="ghost" size="icon" aria-label="Edit">
                  <Link href={`/admin/services/${s._id}/edit`}><Pencil /></Link>
                </Button>
                <DeleteButton action={deleteService.bind(null, s._id)} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
