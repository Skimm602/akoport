"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { identity } from "@/lib/data";
import { Reveal } from "./Reveal";
import { GithubIcon } from "./icons";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the mailto button still works */
    }
  };

  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="card-shadow relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
            {/* accent glow */}
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(99,102,241,0.2),transparent_70%)]" />

            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-accent-bright">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {identity.availableText}
            </span>

            <h2 className="mx-auto mt-6 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-gradient sm:text-5xl">
              Let&apos;s build something that ships.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted">
              Have a website, landing page, or internal tool in mind? I&apos;m open to freelance
              projects and full-time roles — let&apos;s talk about it.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${identity.email}`}
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-accent-foreground shadow-[0_8px_30px_-8px] shadow-accent/60 transition-shadow hover:shadow-[0_10px_40px_-6px] hover:shadow-accent/70"
              >
                <Mail className="h-4 w-4" />
                Email me
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface/50 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent-bright/50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {identity.email}
                  </>
                )}
              </button>

              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface/50 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent-bright/50"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}