// Pure, client-safe catalogue access (no Node APIs here).
import categoriesJson from "../../data/categories.json";
import toolsJson from "../../data/tools.json";
import migrationsJson from "../../data/migrations.json";
import changelogJson from "../../data/changelog.json";
import reviewJson from "../../data/review-queue.json";

export type FeatureValue = "yes" | "partial" | "paid" | "no";

export type Category = {
  slug: string;
  name: string;
  description: string;
  color: string;
  features: { key: string; label: string }[];
};

export type Tool = {
  slug: string;
  name: string;
  kind: "saas" | "oss" | "both";
  category: string;
  website: string;
  license: string;
  description: string;
  pricing: { model: string; startingPrice: string; freeTier: string; notes: string };
  selfHost: { possible: "yes" | "partial" | "no"; difficulty: string; requirements: string; docs: string | null; methods: string[] };
  features: Record<string, FeatureValue>;
  dataExport: string;
  limits?: string;
  lastVerified: string | null;
  affiliate: { program: string; url: string } | null;
};

export type Migration = {
  slug: string;
  from: string;
  to: string;
  difficulty: "easy" | "medium" | "hard";
  estimatedTime: string;
  summary: string;
  dataMigration: string;
  checklist: string[];
};

export type ChangeEntry = {
  date: string;
  type: string;
  title: string;
  detail: string;
  link: string | null;
};

export const categories = categoriesJson as Category[];
export const tools = toolsJson as unknown as Tool[];
export const migrations = migrationsJson as Migration[];
export const changelog = changelogJson as ChangeEntry[];
export const reviewQueue = reviewJson as { generatedAt: string; staleAfterDays: number; items: string[] };

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const migrationBySlug = (slug: string) => migrations.find((m) => m.slug === slug);

export const alternativesFor = (tool: Tool) =>
  tools.filter((t) => t.category === tool.category && t.slug !== tool.slug);

export const migrationsFrom = (slug: string) => migrations.filter((m) => m.from === slug);
export const migrationsTo = (slug: string) => migrations.filter((m) => m.to === slug);

export const labelFor = (v: FeatureValue) => ({ yes: "Yes", partial: "Partial", paid: "Paid plan", no: "No" })[v];

export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
