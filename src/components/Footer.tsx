import Image from "next/image";
import { Mail } from "lucide-react";
import { identity, navLinks } from "@/lib/data";
import { GithubIcon } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-2.5 sm:justify-start">
            <span className="grid h-7 w-7 place-items-center overflow-hidden rounded-lg ring-1 ring-border-strong">
              <Image
                src="/logo.png"
                alt="skimm logo"
                width={56}
                height={56}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="text-sm font-semibold">
              {identity.handle}
              <span className="text-accent-bright">.</span>
            </span>
          </div>
          <p className="mt-3 text-sm text-muted">
            {identity.name} · {identity.role}
          </p>
          <p className="mt-1 text-xs text-faint">{identity.location}</p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${identity.email}`}
            aria-label="Email"
            className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <Mail className="h-[18px] w-[18px]" />
          </a>
          <a
            href={identity.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <GithubIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-border pt-6 text-center text-xs text-faint">
        © {year} {identity.name} ({identity.handle}). Built with Next.js &amp; Tailwind CSS,
        deployed on Vercel.
      </div>
    </footer>
  );
}