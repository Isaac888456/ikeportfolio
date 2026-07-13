import { Wrench } from "lucide-react";

import { Logo } from "@/components/logo";

export function MaintenanceScreen() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <Logo />
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Wrench className="h-7 w-7" />
      </div>
      <div className="max-w-md">
        <h1 className="font-display text-2xl font-bold tracking-tight">
          Down for maintenance
        </h1>
        <p className="mt-2 text-muted-foreground">
          The site is getting a quick tune-up and will be back shortly. Thanks
          for your patience.
        </p>
      </div>
    </div>
  );
}
