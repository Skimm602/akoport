import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: Props) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div
        className={
          "inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-accent-bright"
        }
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" />
        {eyebrow}
      </div>
      <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-gradient sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-pretty leading-relaxed text-muted">{description}</p>
      ) : null}
    </Reveal>
  );
}