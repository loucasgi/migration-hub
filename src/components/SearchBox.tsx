"use client";

import { useMemo, useState } from "react";
import { ToolCard } from "@/components/ui";
import { paletteFor } from "@/lib/colors";
import type { Category, Tool } from "@/lib/content";

export default function SearchBox({ tools, categories }: { tools: Tool[]; categories: Category[] }) {
  const [q, setQ] = useState("");
  const [onlyOss, setOnlyOss] = useState(false);
  const [selected, setSelected] = useState<string[]>([]); // empty = all categories

  const toggle = (slug: string) =>
    setSelected((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]));

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return tools.filter((t) => {
      if (selected.length && !selected.includes(t.category)) return false;
      if (onlyOss && t.kind === "saas") return false;
      if (!term) return true;
      return [t.name, t.description, t.category, t.license].join(" ").toLowerCase().includes(term);
    });
  }, [q, onlyOss, selected, tools]);

  const countFor = (slug: string) => tools.filter((t) => t.category === slug).length;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a SaaS tool or category, e.g. Slack, analytics, Heroku"
          aria-label="Search tools"
          className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        />
        <label className="flex shrink-0 items-center gap-2 text-sm text-stone-700">
          <input type="checkbox" checked={onlyOss} onChange={(e) => setOnlyOss(e.target.checked)} />
          Open-source or self-hostable only
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button
          type="button"
          onClick={() => setSelected([])}
          aria-pressed={selected.length === 0}
          className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
            selected.length === 0 ? "border-stone-800 bg-stone-800 text-white" : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
          }`}
        >
          All categories
        </button>
        {categories.map((c) => {
          const pal = paletteFor(c.color);
          const on = selected.includes(c.slug);
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => toggle(c.slug)}
              aria-pressed={on}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium transition ${on ? pal.chip : pal.chipIdle}`}
            >
              <span className={`h-2 w-2 rounded-full ${on ? "bg-white" : pal.dot}`} aria-hidden />
              {c.name}
              <span className="opacity-70">{countFor(c.slug)}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-stone-500" aria-live="polite">
        {results.length} tool{results.length === 1 ? "" : "s"} shown
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>
      {results.length === 0 && <p className="mt-8 text-stone-600">No tools match. Try a different word or category.</p>}
    </div>
  );
}
