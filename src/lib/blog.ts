// Server-only: reads content/blog/*.md at build time. Do not import from client components.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  type: string;
  generated: boolean;
  html: string;
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** All blog posts from content/blog/*.md, newest first. */
export function getPosts(): BlogPost[] {
  const dir = path.join(process.cwd(), "content", "blog");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      // Make internal links respect the optional basePath
      const body = BASE_PATH ? content.replace(/\]\(\//g, `](${BASE_PATH}/`) : content;
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title ?? file),
        description: String(data.description ?? ""),
        date: String(data.date ?? "1970-01-01"),
        category: String(data.category ?? ""),
        type: String(data.type ?? "article"),
        generated: Boolean(data.generated),
        html: marked.parse(body, { async: false }) as string,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
