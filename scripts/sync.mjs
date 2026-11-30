// Automation entry point (runs on `npm run build` and in CI).
//
//  1. validates the catalogue (fails the build on errors)
//  2. diffs data/*.json against data/snapshot.json
//  3. appends human-readable entries to data/changelog.json and regenerates CHANGELOG.md
//  4. generates blog drafts for price changes, new tools and migration comparisons
//  5. updates data/snapshot.json and prints a review queue of stale entries
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA_DIR, ROOT, loadData, readJson, validate, today, STALE_DAYS } from "./lib.mjs";
import { generatePosts } from "./posts.mjs";

const data = loadData();
const { errors, warnings } = validate(data);
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error("Catalogue is invalid; aborting sync.");
  process.exit(1);
}

const date = today();
const snapshot = readJson("snapshot.json", null);
const entries = [];

// fields that have their own change types above; everything else is "updated"
const withoutTracked = (t) => {
  const { pricing, features, selfHost, lastVerified, ...rest } = t;
  return rest;
};

const price = (t) => t.pricing?.startingPrice ?? "";
const json = (x) => JSON.stringify(x);

function diffTools() {
  const prev = snapshot?.tools ?? {};
  const cur = Object.fromEntries(data.tools.map((t) => [t.slug, t]));
  const added = [];

  for (const [slug, t] of Object.entries(cur)) {
    const p = prev[slug];
    if (!p) {
      added.push(t);
      entries.push({ date, type: "added", title: `Added tool: ${t.name}`, detail: `${t.description}`, link: `/tools/${slug}/` });
      continue;
    }
    if (price(p) !== price(t) || json(p.pricing) !== json(t.pricing)) {
      entries.push({
        date, type: "price-change", title: `Pricing update: ${t.name}`,
        detail: `Was "${p.pricing?.startingPrice}" → now "${t.pricing.startingPrice}".`,
        link: `/tools/${slug}/`,
      });
    }
    if (json(p.features) !== json(t.features) || json(p.selfHost) !== json(t.selfHost)) {
      entries.push({ date, type: "feature-change", title: `Feature / self-hosting update: ${t.name}`, detail: "Feature matrix or self-hosting requirements changed.", link: `/tools/${slug}/` });
    }
    if (json(withoutTracked(p)) !== json(withoutTracked(t))) {
      entries.push({ date, type: "updated", title: `Updated: ${t.name}`, detail: "Profile details changed.", link: `/tools/${slug}/` });
    }
  }
  for (const slug of Object.keys(prev)) {
    if (!cur[slug]) entries.push({ date, type: "removed", title: `Removed tool: ${prev[slug].name}`, detail: "No longer listed.", link: null });
  }
  return added;
}

function diffMigrations() {
  const prev = snapshot?.migrations ?? {};
  const cur = Object.fromEntries(data.migrations.map((m) => [m.slug, m]));
  for (const [slug, m] of Object.entries(cur)) {
    if (!prev[slug]) entries.push({ date, type: "added", title: `New migration guide: ${m.from} → ${m.to}`, detail: m.summary, link: `/migrate/${slug}/` });
    else if (json(prev[slug]) !== json(m)) entries.push({ date, type: "updated", title: `Updated migration guide: ${m.from} → ${m.to}`, detail: "Checklist or details changed.", link: `/migrate/${slug}/` });
  }
  for (const slug of Object.keys(prev)) {
    if (!cur[slug]) entries.push({ date, type: "removed", title: `Removed migration guide: ${slug}`, detail: "", link: null });
  }
}

const isInitial = !snapshot;
const addedTools = diffTools();
diffMigrations();

if (isInitial) {
  entries.length = 0;
  entries.push({
    date, type: "added", title: "Initial catalogue import",
    detail: `${data.tools.length} tools, ${data.migrations.length} migration guides, ${data.categories.length} categories.`,
    link: null,
  });
}

// --- write changelog -----------------------------------------------------
const changelogPath = join(DATA_DIR, "changelog.json");
const existing = readJson("changelog.json", []);
const clean = entries;
// --- blog drafts ---------------------------------------------------------
const postsCreated = generatePosts({
  data, date,
  priceChanges: entries.filter((e) => e.type === "price-change"),
  // the first import is not a "new tool" event
  addedTools: isInitial ? [] : addedTools,
});
for (const p of postsCreated) clean.push({ date, type: "posts", title: `New blog draft: ${p.title}`, detail: p.description, link: `/blog/${p.slug}/` });

if (clean.length) {
  writeFileSync(changelogPath, JSON.stringify([...clean, ...existing], null, 2) + "\n");
}
const all = readJson("changelog.json", []);
writeFileSync(join(ROOT, "CHANGELOG.md"), renderChangelogMd(all));

// --- snapshot ------------------------------------------------------------
const newSnapshot = {
  generatedAt: date,
  tools: Object.fromEntries(data.tools.map((t) => [t.slug, t])),
  migrations: Object.fromEntries(data.migrations.map((m) => [m.slug, m])),
};
writeFileSync(join(DATA_DIR, "snapshot.json"), JSON.stringify(newSnapshot, null, 2) + "\n");

// --- review queue --------------------------------------------------------
const queue = warnings.filter((w) => /verified|verify/.test(w));
writeFileSync(join(DATA_DIR, "review-queue.json"), JSON.stringify({ generatedAt: date, staleAfterDays: STALE_DAYS, items: queue }, null, 2) + "\n");

console.log(`Sync ${date}: ${clean.length} changelog entr${clean.length === 1 ? "y" : "ies"}, ${postsCreated.length} new blog draft(s), ${queue.length} review item(s).`);
for (const e of clean) console.log(`  [${e.type}] ${e.title}`);

function renderChangelogMd(items) {
  const lines = ["# Changelog", "", "All catalogue updates, generated automatically from data changes.", ""];
  let current = "";
  for (const e of items) {
    if (e.date !== current) {
      current = e.date;
      lines.push(`## ${current}`, "");
    }
    lines.push(`- **${labelFor(e.type)}** ${e.title}${e.detail ? ` — ${e.detail}` : ""}`);
  }
  lines.push("");
  return lines.join("\n");
}

function labelFor(type) {
  return { added: "Added", removed: "Removed", updated: "Updated", "price-change": "Price change", "feature-change": "Feature change", posts: "Blog" }[type] ?? type;
}
