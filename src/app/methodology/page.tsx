import type { Metadata } from "next";
import { Crumbs } from "@/components/ui";
import { reviewQueue, tools } from "@/lib/content";

export const metadata: Metadata = {
  title: "Methodology: how we research and update the data",
  description: "How tools are chosen, how prices and features are recorded, and how the site updates itself.",
};

export default function Methodology() {
  const unverified = tools.filter((t) => !t.lastVerified).length;
  return (
    <div className="prose-blog max-w-3xl">
      <Crumbs items={[{ href: "/", label: "Directory" }, { label: "Methodology" }]} />
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">Methodology</h1>

      <h2>What is in the directory</h2>
      <p>
        Tools are included when they are a realistic replacement for a commercial product, or a commercial product that people
        commonly replace with self-hosted software. Each entry has a kind (proprietary SaaS, open source, or both), a license,
        a pricing model, a self-hosting profile and a feature matrix that is comparable within its category.
      </p>

      <h2>How feature values are scored</h2>
      <ul>
        <li><strong>Yes</strong>: available in the current free or self-hosted edition.</li>
        <li><strong>Partial</strong>: available with limits, or only for some platforms or editions.</li>
        <li><strong>Paid plan</strong>: available, but only on a paid tier or add-on.</li>
        <li><strong>No</strong>: not available, or not offered by the vendor.</li>
      </ul>

      <h2>Verification status</h2>
      <p>
        Every record has a <code>lastVerified</code> date in <code>data/tools.json</code>. Records without a date are shown as
        unverified in the review queue. Currently <strong>{unverified} of {tools.length}</strong> tools have no verification
        date yet, and the review queue ({reviewQueue.items.length} items, generated {reviewQueue.generatedAt}) lists them.
        Prices and features should be treated as a starting point until verified against the vendor&apos;s own pages.
      </p>

      <h2>How the site updates itself</h2>
      <ol>
        <li>You edit a JSON file in <code>data/</code> (for example a price in <code>tools.json</code>).</li>
        <li><code>npm run validate</code> checks slugs, categories, feature keys and links. Errors stop the build.</li>
        <li>The sync script compares the data with the last snapshot and writes dated entries to <code>data/changelog.json</code> and <code>CHANGELOG.md</code>.</li>
        <li>Price changes, new tools and migration guides generate blog drafts in <code>content/blog/</code> (only if the file does not exist yet, so edits are never overwritten).</li>
        <li>The static site is built and published. The scheduled workflow repeats this every week.</li>
      </ol>

      <h2>Affiliate links</h2>
      <p>
        Some tools may have partner or affiliate programs. Where a link is an affiliate link it is labelled on the tool page,
        and it is never used to change the ranking or the wording of a comparison.
      </p>
    </div>
  );
}
