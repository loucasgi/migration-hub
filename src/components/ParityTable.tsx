import { ValueBadge } from "@/components/ui";
import { type Category, type Tool } from "@/lib/content";

/** Side-by-side feature matrix for a set of tools in one category. */
export default function ParityTable({ category, tools }: { category: Category; tools: Tool[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-stone-50 text-stone-700">
          <tr>
            <th className="px-4 py-3 font-semibold">Feature</th>
            {tools.map((t) => (
              <th key={t.slug} className="px-4 py-3 font-semibold">
                {t.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {category.features.map((f) => (
            <tr key={f.key}>
              <td className="px-4 py-3 text-stone-700">{f.label}</td>
              {tools.map((t) => (
                <td key={t.slug} className="px-4 py-3">
                  <ValueBadge value={t.features[f.key] ?? "no"} />
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td className="px-4 py-3 text-stone-700">Starting price</td>
            {tools.map((t) => (
              <td key={t.slug} className="px-4 py-3 text-stone-800">
                {t.pricing.startingPrice}
              </td>
            ))}
          </tr>
          <tr>
            <td className="px-4 py-3 text-stone-700">Self-hosting requirements</td>
            {tools.map((t) => (
              <td key={t.slug} className="px-4 py-3 text-stone-800">
                {t.selfHost.requirements}
              </td>
            ))}
          </tr>
          <tr>
            <td className="px-4 py-3 text-stone-700">License</td>
            {tools.map((t) => (
              <td key={t.slug} className="px-4 py-3 text-stone-800">
                {t.license}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
