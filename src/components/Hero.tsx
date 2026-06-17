"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { hero, identity } from "@/lib/data";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  };
  const item = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
      };

  return (
    <section id="top" className="relative flex min-h-dvh items-center px-5 pt-24 sm:px-8">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-6xl"
      >
        {/* availability pill */}
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {identity.availableText}
          </span>
        </motion.div>

        {/* headline */}
        <motion.h1
          variants={item}
          className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          <span className="text-gradient">{hero.headlineLead}</span>
          <span className="text-accent-gradient">{hero.headlineAccent}</span>
          <span className="text-gradient">{hero.headlineTail}</span>
        </motion.h1>

        {/* subtitle */}
        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
        >
          {hero.sub}
        </motion.p>

        {/* meta row */}
        <motion.div
          variants={item}
          className="mt-6 flex items-center gap-2 text-sm text-faint"
        >
          <MapPin className="h-4 w-4" />
          {identity.location}
        </motion.div>

        {/* CTAs */}
        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-accent-foreground shadow-[0_8px_30px_-8px] shadow-accent/60 transition-all hover:shadow-[0_10px_40px_-6px] hover:shadow-accent/70"
          >
            View my work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface/50 px-5 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:border-accent-bright/50 hover:bg-surface"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        {/* tech marquee */}
        <motion.div variants={item} className="mt-16 sm:mt-20">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-faint">Working with</p>
          <div className="mask-fade-x overflow-hidden">
            <div className="flex w-max animate-marquee gap-3">
              {[...hero.stack, ...hero.stack].map((tech, i) => (
                <span
                  key={`${tech}-${i}`}
                  className="whitespace-nowrap rounded-full border border-border bg-surface/50 px-4 py-2 text-sm text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}