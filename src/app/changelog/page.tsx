import type { Metadata } from "next";
import { Crumbs } from "@/components/ui";
import { changelog, fmtDate } from "@/lib/content";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Every catalogue update: new tools, price changes, feature and migration updates.",
};

const labels: Record<string, string> = {
  added: "Added",
  removed: "Removed",
  updated: "Updated",
  "price-change": "Price change",
  "feature-change": "Feature change",
  posts: "Blog",
};

const tone: Record<string, string> = {
  added: "bg-emerald-100 text-emerald-800",
  removed: "bg-rose-100 text-rose-800",
  updated: "bg-stone-200 text-stone-800",
  "price-change": "bg-amber-100 text-amber-900",
  "feature-change": "bg-sky-100 text-sky-800",
  posts: "bg-violet-100 text-violet-800",
};

export default function ChangelogPage() {
  const byDate = new Map<string, typeof changelog>();
  for (const e of changelog) byDate.set(e.date, [...(byDate.get(e.date) ?? []), e]);

  return (
    <div>
      <Crumbs items={[{ href: "/", label: "Directory" }, { label: "Changelog" }]} />
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">Changelog</h1>
      <p className="mt-2 max-w-3xl text-lg text-stone-600">
        Generated automatically whenever the catalogue data changes. The same history is in{" "}
        <code className="rounded bg-stone-100 px-1">CHANGELOG.md</code> and in the RSS feed.
      </p>
      <div className="mt-8 space-y-8">
        {[...byDate.entries()].map(([date, items]) => (
          <section key={date}>
            <h2 className="mb-3 text-lg font-semibold text-stone-900">{fmtDate(date)}</h2>
            <ul className="space-y-2">
              {items.map((e, i) => (
                <li key={i} className="flex flex-wrap items-start gap-3 rounded-lg border border-stone-200 bg-white p-3">
                  <span className={`rounded px-2 py-0.5 text-xs font-medium ${tone[e.type] ?? "bg-stone-100"}`}>
                    {labels[e.type] ?? e.type}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-stone-900">
                      {e.link ? <a href={e.link} className="hover:text-emerald-800">{e.title}</a> : e.title}
                    </p>
                    {e.detail && <p className="text-sm text-stone-600">{e.detail}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
