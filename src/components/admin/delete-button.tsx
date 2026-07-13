"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";

import type { ActionResult } from "@/lib/action-result";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

/**
 * Generic delete control with a proper confirmation dialog. Pass a bound
 * server action, e.g. `deleteProject.bind(null, id)`.
 */
export function DeleteButton({
  action,
  title = "Delete this item?",
  confirmText = "This will permanently remove it. This action can't be undone.",
  redirectTo,
  size = "icon",
  variant = "ghost",
}: {
  action: () => Promise<ActionResult>;
  title?: string;
  confirmText?: string;
  redirectTo?: string;
  size?: "icon" | "sm" | "default";
  variant?: "ghost" | "outline" | "destructive";
}) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function onConfirm() {
    setPending(true);
    setError(null);
    const result = await action();
    setPending(false);
    if (result.success) {
      setOpen(false);
      if (redirectTo) router.push(redirectTo);
      else router.refresh();
    } else {
      setError(result.error ?? "Could not delete. Please try again.");
    }
  }

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
        disabled={pending}
        aria-label="Delete"
        className={variant === "ghost" ? "text-muted-foreground hover:text-destructive" : ""}
      >
        {pending ? <Loader2 className="animate-spin" /> : <Trash2 />}
        {size !== "icon" && "Delete"}
      </Button>

      <ConfirmDialog
        open={open}
        title={title}
        description={confirmText}
        confirmLabel="Delete"
        destructive
        pending={pending}
        error={error}
        onConfirm={onConfirm}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}
