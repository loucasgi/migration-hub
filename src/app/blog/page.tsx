import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/ui";
import { fmtDate } from "@/lib/content";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog: price changes, alternatives and migration notes",
  description: "Articles on SaaS price changes, cheaper and self-hosted alternatives, and migration trade-offs.",
};

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <div>
      <Crumbs items={[{ href: "/", label: "Directory" }, { label: "Blog" }]} />
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">Blog</h1>
      <p className="mt-2 max-w-3xl text-lg text-stone-600">
        Price changes, cheaper alternatives and what to expect when you migrate.
      </p>
      <ul className="mt-8 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
        {posts.map((p) => (
          <li key={p.slug} className="p-5">
            <p className="text-xs uppercase tracking-wide text-stone-500">
              {fmtDate(p.date)} · {p.type.replace("-", " ")}
            </p>
            <Link href={`/blog/${p.slug}/`} className="mt-1 block text-lg font-semibold text-stone-900 hover:text-emerald-800">
              {p.title}
            </Link>
            <p className="mt-1 text-sm text-stone-600">{p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
