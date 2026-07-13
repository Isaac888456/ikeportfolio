import Link from "next/link";
import {
  FolderKanban,
  Gauge,
  Wrench,
  Briefcase,
  GraduationCap,
  Cpu,
  Quote,
  Mail,
  Star,
} from "lucide-react";

import Image from "next/image";

import { getDashboardStats } from "@/lib/data/admin";
import { getMessages } from "@/lib/data/messages";
import { getProfile } from "@/lib/data/profile";

export default async function AdminDashboardPage() {
  const [stats, messages, profile] = await Promise.all([
    getDashboardStats(),
    getMessages(),
    getProfile(),
  ]);
  const recent = messages.slice(0, 5);

  const cards = [
    {
      label: "Projects",
      value: stats.projects,
      hint: `${stats.publishedProjects} published`,
      icon: FolderKanban,
      href: "/admin/projects",
    },
    {
      label: "Featured",
      value: stats.featuredProjects,
      hint: "on the home page",
      icon: Star,
      href: "/admin/projects",
    },
    {
      label: "Skills",
      value: stats.skills,
      hint: "listed",
      icon: Gauge,
      href: "/admin/skills",
    },
    {
      label: "Services",
      value: stats.services,
      hint: "offered",
      icon: Wrench,
      href: "/admin/services",
    },
    {
      label: "Experience",
      value: stats.experiences,
      hint: "roles listed",
      icon: Briefcase,
      href: "/admin/experience",
    },
    {
      label: "Education",
      value: stats.education,
      hint: `${stats.certifications} certification${stats.certifications === 1 ? "" : "s"}`,
      icon: GraduationCap,
      href: "/admin/education",
    },
    {
      label: "Technologies",
      value: stats.technologies,
      hint: "in your stack",
      icon: Cpu,
      href: "/admin/technologies",
    },
    {
      label: "Testimonials",
      value: stats.testimonials,
      hint: "collected",
      icon: Quote,
      href: "/admin/testimonials",
    },
    {
      label: "Messages",
      value: stats.messages,
      hint: `${stats.unreadMessages} unread`,
      icon: Mail,
      href: "/admin/messages",
    },
  ];

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center gap-4">
        {profile?.avatarUrl ? (
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-primary/30">
            <Image
              src={profile.avatarUrl}
              alt={profile.fullName}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-primary/10 font-display text-lg font-bold text-primary">
            {(profile?.fullName ?? "A").charAt(0)}
          </div>
        )}
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            {profile ? `Welcome back, ${profile.fullName.split(" ")[0]}` : "Dashboard"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            An overview of your portfolio content.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{card.label}</span>
              <card.icon className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-3 font-display text-3xl font-bold">{card.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{card.hint}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Recent messages</h2>
          <Link
            href="/admin/messages"
            className="text-sm text-primary hover:underline"
          >
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            No messages yet.
          </p>
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {recent.map((m) => (
              <li key={m._id} className="flex items-center gap-4 p-4">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    m.read ? "bg-border" : "bg-primary"
                  }`}
                  aria-hidden
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {m.name}{" "}
                    <span className="font-normal text-muted-foreground">
                      · {m.email}
                    </span>
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {m.subject || m.message}
                  </p>
                </div>
                <time className="shrink-0 text-xs text-muted-foreground">
                  {new Date(m.createdAt).toLocaleDateString()}
                </time>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
