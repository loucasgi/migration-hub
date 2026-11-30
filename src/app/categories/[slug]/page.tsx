import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ParityTable from "@/components/ParityTable";
import { Crumbs, Disclaimer, Section, ToolCard } from "@/components/ui";
import { categories, categoryBySlug, migrations, tools } from "@/lib/content";
import { paletteFor } from "@/lib/colors";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (!cat) return {};
  return { title: `${cat.name}: self-hosted and SaaS compared`, description: cat.description };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (!cat) notFound();
  const inCat = tools.filter((t) => t.category === cat.slug);
  const migrationLinks = migrations.filter((m) => inCat.some((t) => t.slug === m.from));

  return (
    <div>
      <Crumbs items={[{ href: "/", label: "Directory" }, { label: cat.name }]} />
      <div className={`mb-3 h-1.5 w-24 rounded-full ${paletteFor(cat.color).bar}`} aria-hidden />
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">{cat.name}</h1>
      <p className="mt-2 max-w-3xl text-lg text-stone-600">{cat.description}</p>

      <Section title="Tools in this category">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {inCat.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      </Section>

      <Section title="Side-by-side comparison" id="parity">
        <ParityTable category={cat} tools={inCat} />
        <Disclaimer />
      </Section>

      {migrationLinks.length > 0 && (
        <Section title="Migration guides">
          <ul className="list-disc space-y-1 pl-5">
            {migrationLinks.map((m) => (
              <li key={m.slug}>
                <Link href={`/migrate/${m.slug}/`} className="text-emerald-700 hover:underline">
                  {m.summary}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}
