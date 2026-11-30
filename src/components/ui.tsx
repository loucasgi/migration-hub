import Link from "next/link";
import { type FeatureValue, labelFor, type Tool, categoryBySlug } from "@/lib/content";
import { paletteFor } from "@/lib/colors";

const kindLabel = { saas: "Proprietary SaaS", oss: "Open source", both: "Open source + hosted" } as const;

export function KindBadge({ kind }: { kind: Tool["kind"] }) {
  const tone =
    kind === "saas" ? "bg-stone-100 text-stone-700 ring-stone-300" : "bg-emerald-50 text-emerald-800 ring-emerald-300";
  return <span className={`rounded-full px-2 py-0.5 text-xs ring-1 ring-inset ${tone}`}>{kindLabel[kind]}</span>;
}

export function ValueBadge({ value }: { value: FeatureValue }) {
  const tone = {
    yes: "bg-emerald-100 text-emerald-800",
    partial: "bg-amber-100 text-amber-800",
    paid: "bg-sky-100 text-sky-800",
    no: "bg-stone-100 text-stone-500",
  }[value];
  const mark = { yes: "✓", partial: "◐", paid: "$", no: "✕" }[value];
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-2 py-0.5 text-xs font-medium ${tone}`}>
      <span aria-hidden>{mark}</span>
      {labelFor(value)}
    </span>
  );
}

export function SelfHostBadge({ possible }: { possible: Tool["selfHost"]["possible"] }) {
  const map = {
    yes: ["Self-hostable", "bg-emerald-100 text-emerald-800"],
    partial: ["Partly self-hostable", "bg-amber-100 text-amber-800"],
    no: ["Cloud only", "bg-stone-100 text-stone-600"],
  } as const;
  const [text, tone] = map[possible];
  return <span className={`rounded px-2 py-0.5 text-xs font-medium ${tone}`}>{text}</span>;
}

export function ToolCard({ tool }: { tool: Tool }) {
  const cat = categoryBySlug(tool.category);
  const pal = paletteFor(cat?.color ?? "");
  return (
    <Link
      href={`/tools/${tool.slug}/`}
      className={`group flex flex-col gap-2 rounded-xl border border-l-4 border-stone-200 bg-white p-4 transition hover:shadow-sm ${pal.accent}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold text-stone-900 group-hover:text-emerald-800">{tool.name}</h3>
        <KindBadge kind={tool.kind} />
      </div>
      <p className="text-sm text-stone-600">{tool.description}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-xs text-stone-500">
        <SelfHostBadge possible={tool.selfHost.possible} />
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 ring-1 ring-inset ${pal.badge}`}>
          <span className={`h-2 w-2 rounded-full ${pal.dot}`} aria-hidden />
          {cat?.name}
        </span>
      </div>
    </Link>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-stone-500">
      {items.map((it, i) => (
        <span key={i}>
          {it.href ? (
            <Link href={it.href} className="hover:text-stone-900">
              {it.label}
            </Link>
          ) : (
            <span className="text-stone-700">{it.label}</span>
          )}
          {i < items.length - 1 && <span className="mx-2">/</span>}
        </span>
      ))}
    </nav>
  );
}

export function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="mt-10 scroll-mt-20">
      <h2 className="mb-4 text-xl font-semibold text-stone-900">{title}</h2>
      {children}
    </section>
  );
}

export function Disclaimer() {
  return (
    <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-900 ring-1 ring-amber-200">
      Figures come from this directory&apos;s catalogue and may be out of date. Check the vendor&apos;s pricing page before
      deciding. See <Link href="/methodology/" className="underline">how we verify data</Link>.
    </p>
  );
}
