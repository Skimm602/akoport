"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

const categories = ["All", "Website", "Web App", "Landing Page", "Client Work"] as const;
type Category = (typeof categories)[number];

// Each category gets its own colour so the grid reads lively at a glance.
const categoryColor: Record<Project["category"], string> = {
  Website: "text-indigo-600",
  "Web App": "text-teal-600",
  "Landing Page": "text-pink-600",
  "Client Work": "text-amber-600",
};

export function Projects() {
  const [active, setActive] = useState<Category>("All");
  const reduce = useReducedMotion();

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <section id="work" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected Work"
          title="Things I've shipped"
          description="Real, live projects for real businesses — from public websites and marketing landing pages to login-protected internal systems."
        />

        {/* filter */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface/50 text-muted hover:border-border-strong hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* grid */}
        <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.li
                key={project.title}
                layout
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: reduce ? 0 : i * 0.03 }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group card-shadow relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 ${
        project.featured
          ? "border-accent/40 hover:border-accent"
          : "border-border hover:border-border-strong"
      }`}
    >
      {/* hover glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_-20%,rgba(99,102,241,0.12),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex items-center justify-between gap-3">
        <span
          className={`text-xs font-medium uppercase tracking-wider ${categoryColor[project.category]}`}
        >
          {project.category}
        </span>
        <div className="flex items-center gap-2">
          {project.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent-bright">
              <Star className="h-3 w-3 fill-current" />
              Featured
            </span>
          ) : null}
          <span className="font-mono text-xs text-faint">{project.year}</span>
        </div>
      </div>

      <h3 className="mt-4 flex items-start gap-1.5 text-lg font-semibold tracking-tight">
        <span className="transition-colors group-hover:text-accent-bright">{project.title}</span>
        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-bright" />
      </h3>

      <p className="mt-2.5 flex-1 text-pretty text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-border bg-surface/60 px-2 py-1 text-xs text-faint"
          >
            {tag}
          </li>
        ))}
      </ul>
    </a>
  );
}