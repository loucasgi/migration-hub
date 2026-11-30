"use client";

import { useMemo, useState } from "react";
import { ToolCard } from "@/components/ui";
import type { Tool } from "@/lib/content";

export default function SearchBox({ tools }: { tools: Tool[] }) {
  const [q, setQ] = useState("");
  const [onlyOss, setOnlyOss] = useState(false);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return tools.filter((t) => {
      if (onlyOss && t.kind === "saas") return false;
      if (!term) return true;
      return [t.name, t.description, t.category, t.license].join(" ").toLowerCase().includes(term);
    });
  }, [q, onlyOss, tools]);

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
      <p className="mt-3 text-sm text-stone-500" aria-live="polite">
        {results.length} tool{results.length === 1 ? "" : "s"} shown
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>
      {results.length === 0 && <p className="mt-8 text-stone-600">No tools match. Try a different word.</p>}
    </div>
  );
}
