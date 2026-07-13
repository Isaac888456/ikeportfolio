import { getMessages } from "@/lib/data/messages";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { MessageItem } from "@/components/admin/message-item";

export const metadata = { title: "Messages" };

export default async function AdminMessagesPage() {
  const messages = await getMessages();
  const unread = messages.filter((m) => !m.read).length;

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader
        title="Messages"
        description={
          messages.length === 0
            ? "Contact form submissions land here."
            : `${messages.length} total · ${unread} unread`
        }
      />

      {messages.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          No messages yet.
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {messages.map((m) => (
              <MessageItem key={m._id} message={m} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
