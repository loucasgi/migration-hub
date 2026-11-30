// Shared helpers: load the catalogue and validate it.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const DATA_DIR = join(ROOT, "data");
export const CONTENT_DIR = join(ROOT, "content");

export const FEATURE_VALUES = ["yes", "partial", "paid", "no"];
export const KINDS = ["saas", "oss", "both"];
export const SELF_HOST = ["yes", "partial", "no"];
export const STALE_DAYS = 90;
// Category colours. Each category must use a different one. Matching classes live in src/lib/colors.ts.
export const CATEGORY_COLORS = ["indigo", "sky", "pink", "amber", "teal", "violet", "emerald", "red", "orange", "lime", "slate", "cyan"];

export function readJson(name, fallback = undefined) {
  const file = join(DATA_DIR, name);
  if (!existsSync(file)) {
    if (fallback !== undefined) return fallback;
    throw new Error(`Missing data file: data/${name}`);
  }
  return JSON.parse(readFileSync(file, "utf8"));
}

export function loadData() {
  return {
    categories: readJson("categories.json"),
    tools: readJson("tools.json"),
    migrations: readJson("migrations.json"),
    changelog: readJson("changelog.json", []),
  };
}

export const today = () => new Date().toISOString().slice(0, 10);

export function daysSince(dateStr) {
  const then = new Date(dateStr + "T00:00:00Z").getTime();
  return Math.floor((Date.now() - then) / 86400000);
}

/**
 * Validate the catalogue.
 * Returns { errors: string[], warnings: string[] }.
 * Errors break the build; warnings are shown in the review queue.
 */
export function validate(data) {
  const errors = [];
  const warnings = [];
  const { categories, tools, migrations } = data;

  const catSlugs = new Set(categories.map((c) => c.slug));
  const usedColors = new Map();
  for (const c of categories) {
    if (!CATEGORY_COLORS.includes(c.color)) errors.push(`category "${c.slug}": color must be one of ${CATEGORY_COLORS.join(", ")}`);
    if (usedColors.has(c.color)) errors.push(`category "${c.slug}": color "${c.color}" is already used by "${usedColors.get(c.color)}"`);
    usedColors.set(c.color, c.slug);
  }
  const catFeatures = Object.fromEntries(
    categories.map((c) => [c.slug, new Set(c.features.map((f) => f.key))])
  );

  const seen = new Set();
  for (const t of tools) {
    const where = `tool "${t.slug}"`;
    if (!t.slug || !/^[a-z0-9-]+$/.test(t.slug)) errors.push(`${where}: invalid slug`);
    if (seen.has(t.slug)) errors.push(`${where}: duplicate slug`);
    seen.add(t.slug);
    if (!t.name) errors.push(`${where}: missing name`);
    if (!KINDS.includes(t.kind)) errors.push(`${where}: kind must be one of ${KINDS.join(", ")}`);
    if (!catSlugs.has(t.category)) errors.push(`${where}: unknown category "${t.category}"`);
    if (!/^https?:\/\//.test(t.website || "")) errors.push(`${where}: website must be an https URL`);
    if (!t.description) errors.push(`${where}: missing description`);
    if (!t.pricing || !t.pricing.model || !t.pricing.startingPrice)
      errors.push(`${where}: pricing.model and pricing.startingPrice are required`);
    if (!t.selfHost || !SELF_HOST.includes(t.selfHost.possible))
      errors.push(`${where}: selfHost.possible must be yes/partial/no`);
    for (const [key, val] of Object.entries(t.features || {})) {
      if (catFeatures[t.category] && !catFeatures[t.category].has(key))
        errors.push(`${where}: feature "${key}" is not defined for category ${t.category}`);
      if (!FEATURE_VALUES.includes(val)) errors.push(`${where}: feature "${key}" has invalid value "${val}"`);
    }
    for (const key of catFeatures[t.category] || []) {
      if (!(key in (t.features || {}))) warnings.push(`${where}: missing feature "${key}"`);
    }
    if (t.affiliate && (!t.affiliate.url || !/^https?:\/\//.test(t.affiliate.url)))
      errors.push(`${where}: affiliate.url must be an https URL`);
    if (!t.lastVerified) warnings.push(`${where}: never verified (lastVerified is null)`);
    else if (daysSince(t.lastVerified) > STALE_DAYS)
      warnings.push(`${where}: last verified ${t.lastVerified} (older than ${STALE_DAYS} days)`);
  }

  const toolSlugs = new Set(tools.map((t) => t.slug));
  const migSeen = new Set();
  for (const m of migrations) {
    const where = `migration "${m.slug}"`;
    if (m.slug !== `${m.from}-to-${m.to}`) errors.push(`${where}: slug must be "<from>-to-<to>"`);
    if (migSeen.has(m.slug)) errors.push(`${where}: duplicate slug`);
    migSeen.add(m.slug);
    if (!toolSlugs.has(m.from)) errors.push(`${where}: unknown source tool "${m.from}"`);
    if (!toolSlugs.has(m.to)) errors.push(`${where}: unknown target tool "${m.to}"`);
    if (!Array.isArray(m.checklist) || m.checklist.length < 3)
      errors.push(`${where}: checklist needs at least 3 items`);
    if (!["easy", "medium", "hard"].includes(m.difficulty))
      errors.push(`${where}: difficulty must be easy, medium or hard`);
  }

  return { errors, warnings };
}
