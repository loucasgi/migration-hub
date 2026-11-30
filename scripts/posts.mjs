// Generates blog drafts from catalogue data. Files are only created when they
// do not exist yet, so hand edits are never overwritten.
import { existsSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { CONTENT_DIR } from "./lib.mjs";

const BLOG_DIR = join(CONTENT_DIR, "blog");
const DISCLAIMER =
  "Pricing and features are taken from this directory's catalogue. Vendors change plans often, so always confirm on the official pricing page before you decide.";

const fm = (o) =>
  "---\n" +
  Object.entries(o)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join("\n") +
  "\n---\n\n";

export function generatePosts({ data, date, priceChanges, addedTools }) {
  mkdirSync(BLOG_DIR, { recursive: true });
  const tools = Object.fromEntries(data.tools.map((t) => [t.slug, t]));
  const catName = Object.fromEntries(data.categories.map((c) => [c.slug, c.name]));
  const created = [];
  const year = date.slice(0, 4);

  const write = (slug, { title, description, category, type }, body) => {
    const file = join(BLOG_DIR, `${slug}.md`);
    if (existsSync(file)) return;
    writeFileSync(
      file,
      fm({ title, description, date, category: category ?? "", type, generated: true, draft: false }) + body.trim() + "\n"
    );
    created.push({ slug, title, description });
  };

  const alternativesFor = (t) =>
    data.tools.filter((o) => o.category === t.category && o.slug !== t.slug && (o.kind === "oss" || o.kind === "both") && o.selfHost.possible !== "no");

  const altTable = (alts) =>
    [
      "| Tool | License | Self-hosting | Requirements | Starting price |",
      "| --- | --- | --- | --- | --- |",
      ...alts.map(
        (a) =>
          `| [${a.name}](/tools/${a.slug}/) | ${a.license} | ${a.selfHost.possible === "yes" ? "Yes" : "Partial"} (${a.selfHost.difficulty}) | ${a.selfHost.requirements} | ${a.pricing.startingPrice} |`
      ),
    ].join("\n");

  // 1) "cheaper alternatives" posts for every proprietary tool that has open-source options
  for (const t of data.tools) {
    if (t.kind !== "saas") continue;
    const alts = alternativesFor(t);
    if (!alts.length) continue;
    const cat = catName[t.category];
    write(
      `cheaper-alternatives-to-${t.slug}`,
      {
        title: `Cheaper and self-hosted alternatives to ${t.name} (${year})`,
        description: `Compare ${t.name} with ${alts.length} open-source or self-hostable ${cat.toLowerCase()} alternatives: pricing, licenses and server requirements.`,
        category: t.category,
        type: "alternatives",
      },
      `
${t.name} is a proprietary ${cat.toLowerCase()} tool. Its pricing: **${t.pricing.startingPrice}**. ${t.pricing.notes}

## Why look for an alternative?

Cost is the usual reason: ${t.pricing.model === "per-seat" ? "per-seat billing grows with every new team member" : t.pricing.model === "usage" ? "usage-based billing makes costs hard to predict" : "the free tier does not cover the features you need"}. Self-hosting trades a subscription for a server you control.

## Open-source and self-hostable alternatives

${altTable(alts)}

## What to check before switching

- **License**: AGPL and fair-code licenses allow self-hosting but have conditions for resale; MIT and Apache-2.0 are the most permissive.
- **Operating cost**: a self-hosted tool costs the server plus your time for backups and upgrades.
- **Migration effort**: see the [${t.name} migration guides](/migrate/) for step-by-step checklists.

${DISCLAIMER}
`
    );
  }

  // 2) migration comparison posts
  for (const m of data.migrations) {
    const from = tools[m.from];
    const to = tools[m.to];
    if (!from || !to) continue;
    write(
      `migrating-from-${m.from}-to-${m.to}`,
      {
        title: `Migrating from ${from.name} to ${to.name}: checklist, costs and trade-offs`,
        description: m.summary,
        category: from.category,
        type: "migration",
      },
      `
${m.summary}

**Difficulty:** ${m.difficulty}. **Estimated time:** ${m.estimatedTime}.

## Side-by-side

| | ${from.name} | ${to.name} |
| --- | --- | --- |
| Model | ${from.kind === "saas" ? "Proprietary SaaS" : "Open source"} | ${to.kind === "saas" ? "Proprietary SaaS" : "Open source"} |
| Pricing | ${from.pricing.startingPrice} | ${to.pricing.startingPrice} |
| Self-hosting | ${from.selfHost.possible === "no" ? "No" : "Yes"} | ${to.selfHost.possible === "no" ? "No" : "Yes"} (${to.selfHost.difficulty}) |
| Requirements | ${from.selfHost.requirements} | ${to.selfHost.requirements} |

## Data migration

${m.dataMigration}

## Checklist

${m.checklist.map((c) => `- [ ] ${c}`).join("\n")}

Full interactive guide: [${from.name} to ${to.name}](/migrate/${m.slug}/).

${DISCLAIMER}
`
    );
  }

  // 3) price change drafts (one per tool per day)
  for (const e of priceChanges) {
    const slug = e.title.replace(/^Pricing update: /, "");
    const t = data.tools.find((x) => x.name === slug);
    if (!t) continue;
    const alts = alternativesFor(t).slice(0, 4);
    write(
      `${date}-${t.slug}-price-change`,
      {
        title: `${t.name} changed its pricing: what it means for you`,
        description: `${t.name} updated its pricing. Here is what changed and which alternatives may cost less.`,
        category: t.category,
        type: "price-change",
      },
      `
On ${date} our catalogue recorded a pricing change for **${t.name}**.

- **Before:** ${e.detail.match(/Was "(.*)" →/)?.[1] ?? "see previous changelog entry"}
- **Now:** ${t.pricing.startingPrice}

${t.pricing.notes}

## Cheaper or self-hosted options

${alts.length ? altTable(alts) : "No self-hostable alternatives are listed in this category yet."}

Check the official pricing page before changing plans. ${DISCLAIMER}
`
    );
  }

  // 4) new-tool posts (only when a tool is added after the initial import)
  for (const t of addedTools) {
    const alts = alternativesFor(t);
    write(
      `new-in-directory-${t.slug}`,
      {
        title: `New in the directory: ${t.name}`,
        description: t.description,
        category: t.category,
        type: "new-tool",
      },
      `
We added **${t.name}** to the directory. ${t.description}

- **Pricing:** ${t.pricing.startingPrice}
- **Self-hosting:** ${t.selfHost.possible === "no" ? "not available" : `${t.selfHost.possible} (${t.selfHost.requirements})`}

${alts.length ? `## Alternatives in the same category\n\n${altTable(alts)}` : ""}

${DISCLAIMER}
`
    );
  }

  return created;
}
