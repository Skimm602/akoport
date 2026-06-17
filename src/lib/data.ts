// ──────────────────────────────────────────────────────────────────────────
// Single source of truth for all portfolio content.
// Edit this file to update copy, links, projects, and skills.
// (Tip: add your full name to `name` / `fullName` below whenever you like.)
// ──────────────────────────────────────────────────────────────────────────

export const identity = {
  name: "John",
  handle: "skimm",
  fullName: "John", // ← put your full legal name here if you want it on the page
  role: "Full-Stack Web Developer",
  location: "Ormoc City, Leyte · Philippines",
  email: "trillanacymon@gmail.com",
  github: "https://github.com/Skimm602",
  available: true,
  availableText: "Available for freelance & full-time",
} as const;

export const hero = {
  eyebrow: "Full-Stack Web Developer · Ormoc City, PH",
  // The {accent} token is rendered with the gradient highlight.
  headlineLead: "I'm John. I build ",
  headlineAccent: "web systems",
  headlineTail: " businesses actually use.",
  sub: "Computer Engineering graduate and full-stack developer. For the past six months I've shipped websites, landing pages, and internal tools for print and signage businesses — from conversion-focused marketing pages to login-protected quotation systems.",
  stack: ["React", "Next.js", "TypeScript", "Ruby on Rails", "Python", "Google Apps Script", "Tailwind CSS"],
} as const;

export const about = {
  heading: "A developer who ships real, used software.",
  paragraphs: [
    "I'm John — friends call me skimm. I'm a Computer Engineering graduate based in Ormoc City, Leyte, working as a full-stack web developer.",
    "Over the last six months I've helped local print and signage businesses move online and automate the tedious parts of their day — from conversion-focused landing pages to a login-protected quotation and receipt system covering 18+ product types.",
    "I'm comfortable across the stack: React and Next.js on the front end; Ruby on Rails, Python, and Google Apps Script on the back end; plus CRM work in GoHighLevel. I care about clean UI, fast load times, and software people actually enjoy using.",
  ],
  stats: [
    { value: "6mo", label: "Full-stack experience" },
    { value: "7+", label: "Projects shipped" },
    { value: "3", label: "Businesses served" },
    { value: "BSCpE", label: "Computer Eng. graduate" },
  ],
} as const;

export type SkillGroup = {
  title: string;
  icon: "code" | "server" | "wrench";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "code",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend & Automation",
    icon: "server",
    items: ["Ruby on Rails", "Python", "PHP", "Google Apps Script", "REST APIs", "Google Sheets"],
  },
  {
    title: "Platforms & Tools",
    icon: "wrench",
    items: ["Git & GitHub", "Vercel", "GoHighLevel CRM", "Responsive Design", "SEO Basics"],
  },
];

export type Project = {
  title: string;
  category: "Website" | "Web App" | "Landing Page" | "Client Work";
  description: string;
  tags: string[];
  href: string;
  year: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Ormoc Print Shop",
    category: "Website",
    description:
      "Public-facing website for a local Ormoc print shop — services, product showcase, and an inquiry flow that brings walk-in customers online.",
    tags: ["Web Design", "Responsive", "SEO"],
    href: "https://ormocprintshop.com",
    year: "2025",
    featured: true,
  },
  {
    title: "Print Shop Quotation System",
    category: "Web App",
    description:
      "Login-protected internal tool that generates customer quotations and receipts across 18+ product types — tarpaulin, signage, mugs, stickers, apparel and more — backed by Google Sheets.",
    tags: ["Google Apps Script", "JavaScript", "Google Sheets"],
    href: "https://script.google.com/macros/s/AKfycbwF_xQxX8K_ye4GEUcpwPhe0yQZUm-u8z_pfoT8UQ1aSX_c6IJKs6ZW5Q8qa94oBHQq/exec",
    year: "2025",
    featured: true,
  },
  {
    title: "PrintJoy — Receipt & Order System",
    category: "Web App",
    description:
      "Order-intake and receipt-generation flow for PrintJoy PH, turning manual order taking into a structured, repeatable digital process.",
    tags: ["Web App", "Forms", "Automation"],
    href: "https://printjoyph.com/receiptorder",
    year: "2025",
  },
  {
    title: "PrintJoy — Tarpaulin Landing",
    category: "Landing Page",
    description:
      "Conversion-focused landing page for PrintJoy's tarpaulin printing service, built to capture leads straight from ad traffic.",
    tags: ["Landing Page", "Marketing", "Responsive"],
    href: "https://printjoyph.com/tarplandingpage",
    year: "2025",
  },
  {
    title: "PrintJoy — Signage Landing",
    category: "Landing Page",
    description:
      "Landing page for PrintJoy's signage line — a clear value proposition, gallery, and a single direct call-to-action.",
    tags: ["Landing Page", "Marketing", "Responsive"],
    href: "https://printjoyph.com/signage-landing-page",
    year: "2025",
  },
  {
    title: "Order & Receipt Automation",
    category: "Web App",
    description:
      "A second Google Apps Script web app handling order and receipt workflows, using Google Sheets as a lightweight, no-cost database.",
    tags: ["Google Apps Script", "Automation", "Google Sheets"],
    href: "https://script.google.com/macros/s/AKfycbwNj6Rsp21zSe2YtsrErNT8mKgZUAKrHgvXELClOZBZRsHN6T2d8_zVr9Hc0bmqtCRzWg/exec",
    year: "2025",
  },
  {
    title: "Architecture Portfolio",
    category: "Client Work",
    description:
      "A polished portfolio site built for an architect client — project storytelling, smooth scrolling, and a clean editorial layout. Shipped on Vercel.",
    tags: ["Next.js", "TypeScript", "Vercel"],
    href: "https://porfolio-eight-fawn.vercel.app/",
    year: "2026",
    featured: true,
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;