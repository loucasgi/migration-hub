import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import { categories, fmtDate, migrations, tools, toolBySlug } from "@/lib/content";
import { getPosts } from "@/lib/blog";
import { paletteFor } from "@/lib/colors";

export default function HomePage() {
  const posts = getPosts().slice(0, 3);
  const selfHostable = tools.filter((t) => t.selfHost.possible !== "no").length;

  return (
    <div className="space-y-12">
      <section>
        <p className="text-sm font-medium uppercase tracking-wide text-emerald-700">Migration Path Hub</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
          Replace pricey SaaS with tools you can host yourself, or with cheaper options.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-600">
          {tools.length} tools across {categories.length} categories, {selfHostable} of them self-hostable, with side-by-side
          feature matrices, pricing models and step-by-step migration checklists.
        </p>
      </section>

      <section id="directory" aria-label="Tool directory">
        <h2 className="mb-4 text-xl font-semibold text-stone-900">Browse the directory</h2>
        <SearchBox tools={tools} categories={categories} />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-stone-900">Categories</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const pal = paletteFor(c.color);
            return (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}/`}
                className="overflow-hidden rounded-xl border border-stone-200 bg-white hover:shadow-sm"
              >
                <div className={`h-1.5 ${pal.bar}`} aria-hidden />
                <div className="p-4">
                  <h3 className="flex items-center gap-2 font-semibold text-stone-900">
                    <span className={`h-2.5 w-2.5 rounded-full ${pal.dot}`} aria-hidden />
                    {c.name}
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">{c.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold text-stone-900">Migration paths</h2>
          <Link href="/migrate/" className="text-sm text-emerald-700 hover:underline">
            All migrations →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {migrations.slice(0, 6).map((m) => (
            <Link
              key={m.slug}
              href={`/migrate/${m.slug}/`}
              className="rounded-xl border border-stone-200 bg-white p-4 hover:border-emerald-400"
            >
              <p className="font-semibold text-stone-900">
                {toolBySlug(m.from)?.name} <span className="text-stone-400">→</span> {toolBySlug(m.to)?.name}
              </p>
              <p className="mt-1 text-sm text-stone-600">{m.summary}</p>
              <p className="mt-2 text-xs text-stone-500">
                Difficulty: {m.difficulty} · {m.estimatedTime}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section>
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-xl font-semibold text-stone-900">Latest from the blog</h2>
            <Link href="/blog/" className="text-sm text-emerald-700 hover:underline">
              All posts →
            </Link>
          </div>
          <ul className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {posts.map((p) => (
              <li key={p.slug} className="p-4">
                <Link href={`/blog/${p.slug}/`} className="font-medium text-stone-900 hover:text-emerald-800">
                  {p.title}
                </Link>
                <p className="text-sm text-stone-500">
                  {fmtDate(p.date)} · {p.description}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
