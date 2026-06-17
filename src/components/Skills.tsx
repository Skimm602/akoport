import { Code2, Server, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  server: Server,
  wrench: Wrench,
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
            return (
              <Reveal key={group.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-border-strong">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface text-accent-bright transition-colors group-hover:border-accent-bright/40">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-semibold">{group.title}</h3>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-border bg-surface/60 px-3 py-1.5 text-sm text-muted"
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