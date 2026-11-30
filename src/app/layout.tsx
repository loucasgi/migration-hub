import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Migration Path Hub: self-hosted alternatives to SaaS tools",
    template: "%s | Migration Path Hub",
  },
  description:
    "Find self-hosted and lower-cost alternatives to SaaS tools, compare features and pricing side by side, and follow step-by-step migration checklists.",
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
};

const nav = [
  { href: "/", label: "Directory" },
  { href: "/migrate/", label: "Migrations" },
  { href: "/blog/", label: "Blog" },
  { href: "/changelog/", label: "Changelog" },
  { href: "/methodology/", label: "Methodology" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-stone-200 bg-white/90 backdrop-blur sticky top-0 z-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
            <Link href="/" className="font-semibold text-stone-900">
              Migration<span className="text-emerald-700">Path</span> Hub
            </Link>
            <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-600">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="hover:text-stone-900">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">{children}</main>
        <footer className="border-t border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-stone-500">
            <p>
              Independent directory. Not affiliated with any tool listed. Pricing and features change often: always confirm on the
              vendor&apos;s site. Some links may become affiliate links, which are marked where they appear.
            </p>
            <p className="mt-2">
              <Link href="/methodology/" className="underline">How we research and update this data</Link> ·{" "}
              <Link href="/feed.xml" className="underline">RSS</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
