import { Code2, Server, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  server: Server,
  wrench: Wrench,
};

// A distinct colour per group keeps the section lively but on-brand.
const accents: Record<SkillGroup["icon"], { icon: string; chip: string }> = {
  code: {
    icon: "border-indigo-200 bg-indigo-50 text-indigo-600 group-hover:border-indigo-400",
    chip: "border-indigo-100 bg-indigo-50/60 text-indigo-700",
  },
  server: {
    icon: "border-teal-200 bg-teal-50 text-teal-600 group-hover:border-teal-400",
    chip: "border-teal-100 bg-teal-50/60 text-teal-700",
  },
  wrench: {
    icon: "border-amber-200 bg-amber-50 text-amber-600 group-hover:border-amber-400",
    chip: "border-amber-100 bg-amber-50/60 text-amber-700",
  },
};

export function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="The tools I build with"
          description="A pragmatic, full-stack toolkit — enough front-end polish to make things feel premium, and enough back-end range to make them actually work."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon];
            const accent = accents[group.icon];
            return (
              <Reveal key={group.title} delay={i * 0.08}>
                <div className="group card-shadow h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-border-strong">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl border transition-colors ${accent.icon}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-semibold">{group.title}</h3>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-lg border px-3 py-1.5 text-sm ${accent.chip}`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}