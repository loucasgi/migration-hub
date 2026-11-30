import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, Disclaimer, KindBadge, Section, SelfHostBadge, ToolCard } from "@/components/ui";
import {
  alternativesFor,
  categoryBySlug,
  migrationsFrom,
  migrationsTo,
  toolBySlug,
  tools,
} from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) return {};
  return {
    title: `${tool.name}: pricing, self-hosting and alternatives`,
    description: `${tool.description} Starting price: ${tool.pricing.startingPrice}. Self-hosting: ${tool.selfHost.possible === "no" ? "not available" : tool.selfHost.requirements}.`,
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) notFound();
  const cat = categoryBySlug(tool.category)!;
  const alts = alternativesFor(tool);
  const from = migrationsFrom(tool.slug);
  const to = migrationsTo(tool.slug);

  return (
    <article>
      <Crumbs
        items={[
          { href: "/", label: "Directory" },
          { href: `/categories/${cat.slug}/`, label: cat.name },
          { label: tool.name },
        ]}
      />

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <KindBadge kind={tool.kind} />
          <SelfHostBadge possible={tool.selfHost.possible} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">{tool.name}</h1>
        <p className="max-w-3xl text-lg text-stone-600">{tool.description}</p>
        <p className="text-sm text-stone-500">
          License: {tool.license} ·{" "}
          <a href={tool.website} rel="nofollow noopener" target="_blank" className="underline">
            Official site
          </a>
        </p>
      </header>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold text-stone-900">Pricing</h2>
          <p className="mt-2 text-stone-800">{tool.pricing.startingPrice}</p>
          <dl className="mt-3 space-y-1 text-sm text-stone-600">
            <div>
              <dt className="inline font-medium">Model: </dt>
              <dd className="inline">{tool.pricing.model}</dd>
            </div>
            <div>
              <dt className="inline font-medium">Free tier: </dt>
              <dd className="inline">{tool.pricing.freeTier}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-stone-600">{tool.pricing.notes}</p>
          {tool.limits && <p className="mt-3 text-sm text-stone-600"><strong>Limits:</strong> {tool.limits}</p>}
          <Disclaimer />
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold text-stone-900">Self-hosting</h2>
          <p className="mt-2 text-sm text-stone-800">
            <strong>Difficulty:</strong> {tool.selfHost.difficulty}
          </p>
          <p className="mt-1 text-sm text-stone-800">
            <strong>Requirements:</strong> {tool.selfHost.requirements}
          </p>
          {tool.selfHost.methods.length > 0 && (
            <p className="mt-1 text-sm text-stone-800">
              <strong>Install methods:</strong> {tool.selfHost.methods.join(", ")}
            </p>
          )}
          {tool.selfHost.docs && (
            <p className="mt-3 text-sm">
              <a href={tool.selfHost.docs} rel="nofollow noopener" target="_blank" className="text-emerald-700 underline">
                Official self-hosting docs
              </a>
            </p>
          )}
          <p className="mt-3 text-sm text-stone-600">
            <strong>Data export:</strong> {tool.dataExport}
          </p>
          {tool.affiliate && (
            <p className="mt-4 rounded-lg bg-stone-50 p-3 text-xs text-stone-600 ring-1 ring-stone-200">
              Affiliate link: we may earn a commission if you sign up through{" "}
              <a href={tool.affiliate.url} rel="sponsored nofollow noopener" target="_blank" className="underline">
                {tool.affiliate.program}
              </a>
              , at no extra cost to you.
            </p>
          )}
        </div>
      </div>

      <Section title="Feature matrix" id="features">
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="min-w-full text-left text-sm">
            <tbody className="divide-y divide-stone-100">
              {cat.features.map((f) => (
                <tr key={f.key}>
                  <th scope="row" className="px-4 py-3 font-medium text-stone-700">
                    {f.label}
                  </th>
                  <td className="px-4 py-3 text-stone-800">{featureText(tool.features[f.key] ?? "no")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-stone-500">
          Compare directly: see the parity tables in the{" "}
          <Link href={`/categories/${cat.slug}/`} className="underline">
            {cat.name}
          </Link>{" "}
          category.
        </p>
      </Section>

      {(from.length > 0 || to.length > 0) && (
        <Section title="Migration paths">
          <ul className="space-y-2">
            {from.map((m) => (
              <li key={m.slug}>
                <Link href={`/migrate/${m.slug}/`} className="text-emerald-700 hover:underline">
                  Move from {tool.name} to {toolBySlug(m.to)?.name}
                </Link>{" "}
                <span className="text-sm text-stone-500">({m.difficulty}, {m.estimatedTime})</span>
              </li>
            ))}
            {to.map((m) => (
              <li key={m.slug}>
                <Link href={`/migrate/${m.slug}/`} className="text-emerald-700 hover:underline">
                  Move to {tool.name} from {toolBySlug(m.from)?.name}
                </Link>{" "}
                <span className="text-sm text-stone-500">({m.difficulty}, {m.estimatedTime})</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title={`Alternatives in ${cat.name.toLowerCase()}`}>
        {alts.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {alts.map((a) => (
              <ToolCard key={a.slug} tool={a} />
            ))}
          </div>
        ) : (
          <p className="text-stone-600">No other tools in this category yet.</p>
        )}
      </Section>
    </article>
  );
}

function featureText(v: string) {
  return { yes: "Yes", partial: "Partially", paid: "Only on paid plans", no: "No" }[v as "yes" | "partial" | "paid" | "no"];
}
