import { getPosts } from "@/lib/blog";

export const dynamic = "force-static";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = getPosts()
    .slice(0, 50)
    .map(
      (p) => `  <item>
    <title>${esc(p.title)}</title>
    <link>${SITE}${BASE}/blog/${p.slug}/</link>
    <guid>${SITE}${BASE}/blog/${p.slug}/</guid>
    <pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate>
    <description>${esc(p.description)}</description>
  </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Migration Path Hub</title>
  <link>${SITE}${BASE}/</link>
  <description>Self-hosted and lower-cost alternatives to SaaS tools.</description>
${items}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
