import type { Metadata } from "next";
import Link from "next/link";
import { migrations, toolBySlug } from "@/lib/content";
import { Crumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Migration paths: move from SaaS to self-hosted tools",
  description: "Step-by-step migration guides with feature parity tables and checklists.",
};

export default function MigrateIndex() {
  return (
    <div>
      <Crumbs items={[{ href: "/", label: "Directory" }, { label: "Migrations" }]} />
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">Migration paths</h1>
      <p className="mt-2 max-w-3xl text-lg text-stone-600">
        Each guide compares the two tools feature by feature and gives you a checklist for moving data, users and integrations.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {migrations.map((m) => (
          <Link
            key={m.slug}
            href={`/migrate/${m.slug}/`}
            className="rounded-xl border border-stone-200 bg-white p-5 hover:border-emerald-400"
          >
            <p className="text-lg font-semibold text-stone-900">
              {toolBySlug(m.from)?.name} <span className="text-stone-400">→</span> {toolBySlug(m.to)?.name}
            </p>
            <p className="mt-2 text-sm text-stone-600">{m.summary}</p>
            <p className="mt-3 text-xs text-stone-500">
              {m.difficulty} · {m.estimatedTime} · {m.checklist.length} checklist steps
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
