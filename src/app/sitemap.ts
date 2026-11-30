import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { categories, migrations, tools } from "@/lib/content";
import { getPosts } from "@/lib/blog";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${SITE}${BASE}${p}`;
  const now = new Date();
  return [
    { url: url("/"), lastModified: now },
    { url: url("/migrate/"), lastModified: now },
    { url: url("/blog/"), lastModified: now },
    { url: url("/changelog/"), lastModified: now },
    { url: url("/methodology/"), lastModified: now },
    ...tools.map((t) => ({ url: url(`/tools/${t.slug}/`), lastModified: now })),
    ...categories.map((c) => ({ url: url(`/categories/${c.slug}/`), lastModified: now })),
    ...migrations.map((m) => ({ url: url(`/migrate/${m.slug}/`), lastModified: now })),
    ...getPosts().map((p) => ({ url: url(`/blog/${p.slug}/`), lastModified: new Date(p.date) })),
  ];
}
