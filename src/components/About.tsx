import { about } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title={about.heading} />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* bio */}
          <Reveal delay={0.05} className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-pretty leading-relaxed ${
                  i === 0 ? "text-lg text-foreground" : "text-muted"
                }`}
              >
                {p}
              </p>
            ))}
          </Reveal>

          {/* stats */}
          <Reveal delay={0.12}>
            <div className="card-shadow grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card p-6 transition-colors hover:bg-indigo-50/50"
                >
                  <div className="text-3xl font-semibold tracking-tight text-accent-bright sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm leading-snug text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}