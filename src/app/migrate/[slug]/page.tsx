import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Checklist from "@/components/Checklist";
import ParityTable from "@/components/ParityTable";
import { Crumbs, Disclaimer, Section } from "@/components/ui";
import { categoryBySlug, migrationBySlug, migrations, toolBySlug, fmtDate, changelog } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return migrations.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = migrationBySlug(slug);
  if (!m) return {};
  const from = toolBySlug(m.from)?.name;
  const to = toolBySlug(m.to)?.name;
  return {
    title: `Migrate from ${from} to ${to}: checklist and feature comparison`,
    description: m.summary,
  };
}

export default async function MigrationPage({ params }: Props) {
  const { slug } = await params;
  const m = migrationBySlug(slug);
  if (!m) notFound();
  const from = toolBySlug(m.from)!;
  const to = toolBySlug(m.to)!;
  const cat = categoryBySlug(from.category)!;
  const updates = changelog.filter((c) => c.link === `/migrate/${m.slug}/`);

  return (
    <article>
      <Crumbs
        items={[
          { href: "/", label: "Directory" },
          { href: "/migrate/", label: "Migrations" },
          { label: `${from.name} → ${to.name}` },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">
        Migrate from {from.name} to {to.name}
      </h1>
      <p className="mt-3 max-w-3xl text-lg text-stone-600">{m.summary}</p>
      <div className="mt-4 flex flex-wrap gap-3 text-sm text-stone-600">
        <span className="rounded-full bg-stone-100 px-3 py-1">Difficulty: {m.difficulty}</span>
        <span className="rounded-full bg-stone-100 px-3 py-1">Estimated time: {m.estimatedTime}</span>
        {updates.length > 0 && (
          <span className="rounded-full bg-stone-100 px-3 py-1">Last updated: {fmtDate(updates[0].date)}</span>
        )}
      </div>

      <Section title="Feature parity">
        <ParityTable category={cat} tools={[from, to]} />
        <Disclaimer />
      </Section>

      <Section title="Data migration">
        <p className="rounded-xl border border-stone-200 bg-white p-5 text-stone-800">{m.dataMigration}</p>
      </Section>

      <Section title="Migration checklist">
        <p className="mb-4 text-sm text-stone-600">
          Tick items as you go. Progress is saved in this browser only; nothing is sent to a server.
        </p>
        <Checklist migrationSlug={m.slug} items={m.checklist} />
      </Section>

      <Section title="Next steps">
        <ul className="list-disc space-y-1 pl-5 text-stone-700">
          <li>
            <Link href={`/tools/${to.slug}/`} className="text-emerald-700 hover:underline">
              Read the {to.name} profile
            </Link>{" "}
            (pricing, self-hosting requirements)
          </li>
          <li>
            <Link href={`/tools/${from.slug}/`} className="text-emerald-700 hover:underline">
              Read the {from.name} profile
            </Link>
          </li>
          <li>
            <Link href="/blog/" className="text-emerald-700 hover:underline">
              Read related articles
            </Link>
          </li>
        </ul>
      </Section>
    </article>
  );
}
