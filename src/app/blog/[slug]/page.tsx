import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/ui";
import { fmtDate } from "@/lib/content";
import { getPosts } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <Crumbs items={[{ href: "/", label: "Directory" }, { href: "/blog/", label: "Blog" }, { label: post.title }]} />
      <p className="text-sm text-stone-500">{fmtDate(post.date)}</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">{post.title}</h1>
      <p className="mt-3 text-lg text-stone-600">{post.description}</p>
      <div className="prose-blog mt-8 max-w-3xl" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
