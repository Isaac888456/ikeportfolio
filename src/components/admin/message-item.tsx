"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Mail, MailOpen, Trash2, Loader2, ChevronDown } from "lucide-react";

import type { MessageData } from "@/lib/data/messages";
import { setMessageRead, deleteMessage } from "@/app/actions/messages";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

export function MessageItem({ message }: { message: MessageData }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteError, setDeleteError] = React.useState<string | null>(null);

  async function toggleRead() {
    setPending(true);
    await setMessageRead(message._id, !message.read);
    setPending(false);
    router.refresh();
  }

  async function onDelete() {
    setPending(true);
    setDeleteError(null);
    const res = await deleteMessage(message._id);
    setPending(false);
    if (res.success) {
      setConfirmOpen(false);
      router.refresh();
    } else {
      setDeleteError(res.error ?? "Could not delete. Please try again.");
    }
  }

  return (
    <li className={cn("p-4", !message.read && "bg-primary/[0.03]")}>
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full",
            message.read ? "bg-border" : "bg-primary"
          )}
          aria-hidden
        />
        <button
          onClick={() => setOpen((v) => !v)}
          className="min-w-0 flex-1 text-left"
        >
          <p className="truncate text-sm font-medium">
            {message.name}{" "}
            <span className="font-normal text-muted-foreground">
              · {message.email}
            </span>
          </p>
          <p className="truncate text-sm text-muted-foreground">
            {message.subject || message.message}
          </p>
        </button>
        <time className="hidden shrink-0 text-xs text-muted-foreground sm:block">
          {new Date(message.createdAt).toLocaleString()}
        </time>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </div>

      {open && (
        <div className="mt-3 space-y-3 pl-5">
          {message.subject && (
            <p className="text-sm font-medium">{message.subject}</p>
          )}
          <p className="whitespace-pre-wrap text-sm text-muted-foreground">
            {message.message}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm">
              <a href={`mailto:${message.email}`}>Reply by email</a>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleRead}
              disabled={pending}
            >
              {pending ? (
                <Loader2 className="animate-spin" />
              ) : message.read ? (
                <Mail />
              ) : (
                <MailOpen />
              )}
              Mark as {message.read ? "unread" : "read"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setDeleteError(null);
                setConfirmOpen(true);
              }}
              disabled={pending}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 />
              Delete
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this message?"
        description={`The message from ${message.name} will be permanently removed. This action can't be undone.`}
        confirmLabel="Delete"
        destructive
        pending={pending}
        error={deleteError}
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </li>
  );
}
