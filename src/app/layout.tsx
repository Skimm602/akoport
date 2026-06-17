import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";
import { identity } from "@/lib/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = `${identity.name} — ${identity.role}`;
const description =
  "Computer Engineering graduate and full-stack web developer based in Ormoc City, Philippines. I build fast websites, landing pages, and internal tools for real businesses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://akoport.vercel.app"),
  title: {
    default: title,
    template: `%s — ${identity.name}`,
  },
  description,
  keywords: [
    "John",
    "skimm",
    "full-stack developer",
    "web developer Philippines",
    "Next.js developer",
    "React developer",
    "Ormoc City developer",
    "portfolio",
  ],
  authors: [{ name: identity.name, url: identity.github }],
  creator: identity.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title,
    description,
    siteName: `${identity.name} · Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f8ff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-background text-foreground selection:text-white">
        {children}
      </body>
    </html>
  );
}