"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { setProjectPublished } from "@/app/actions/projects";
import { cn } from "@/lib/utils";

export function PublishToggle({
  id,
  published,
}: {
  id: string;
  published: boolean;
}) {
  const router = useRouter();
  const [on, setOn] = React.useState(published);
  const [pending, setPending] = React.useState(false);

  async function toggle() {
    const next = !on;
    setOn(next);
    setPending(true);
    const res = await setProjectPublished(id, next);
    setPending(false);
    if (res.success) router.refresh();
    else setOn(!next); // revert on failure
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={on ? "Published — click to unpublish" : "Draft — click to publish"}
      onClick={toggle}
      disabled={pending}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors disabled:opacity-50",
        on ? "bg-primary" : "bg-input"
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 transform rounded-full bg-background transition-transform",
          on ? "translate-x-4" : "translate-x-0.5"
        )}
      />
    </button>
  );
}
