"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";

import type { ProjectData } from "@/lib/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "@/components/projects/project-card";

const ALL = "All";

export function ProjectFilter({
  projects,
  categories,
}: {
  projects: ProjectData[];
  categories: string[];
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = React.useState<string>(ALL);
  const [query, setQuery] = React.useState("");
  const [tag, setTag] = React.useState<string | null>(null);

  // Union of all tags across projects, for the tag filter row.
  const allTags = React.useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [projects]);

  const tabs = [ALL, ...categories];

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (active !== ALL && p.category !== active) return false;
      if (tag && !p.tags.includes(tag)) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.summary,
        p.category,
        ...p.tags,
        ...p.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, active, tag, query]);

  const hasFilters = active !== ALL || tag !== null || query.trim() !== "";

  function reset() {
    setActive(ALL);
    setTag(null);
    setQuery("");
  }

  return (
    <div>
      <div className="flex flex-col gap-4">
        {/* Search */}
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, tech, tags…"
            aria-label="Search projects"
            className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
        </div>

        {/* Category tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter by category"
        >
          {tabs.map((tab) => {
            const isActive = tab === active;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Tag chips */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Tags
            </span>
            {allTags.map((t) => {
              const isActive = tag === t;
              return (
                <button
                  key={t}
                  onClick={() => setTag(isActive ? null : t)}
                  aria-pressed={isActive}
                  className={cn(
                    "rounded-md border px-2.5 py-1 text-xs transition-colors",
                    isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  )}
                >
                  {t}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center gap-4">
        <p className="text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </p>
        {hasFilters && (
          <button
            onClick={reset}
            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-muted-foreground">
          No projects match your filters.
        </p>
      ) : (
        <motion.div
          layout={!reduce}
          className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project._id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} className="h-full" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
