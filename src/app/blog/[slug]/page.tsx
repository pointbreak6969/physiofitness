import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { getBlogPostBySlug } from "@/lib/blogs";
import MarkdownRenderer from "@/components/shared/MarkdownRenderer";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  return {
    title: post ? `${post.title} — PhysioFitness` : "Blog — PhysioFitness",
    description: post?.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <section className="bg-surface-page py-12 lg:py-20">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-ink-muted hover:text-accent-blue transition-colors duration-150 mb-8"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          Back to blog
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="bg-accent-blue-soft text-accent-blue rounded-md px-2.5 py-0.5 text-[12px] font-medium">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[12.5px] text-ink-muted">
            <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
            {post.date}
          </span>
        </div>

        <h1 className="text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.025em] font-medium text-ink-primary mb-5">
          {post.title}
        </h1>

        <p className="text-[16px] text-ink-secondary leading-relaxed border-y border-line-hairline py-5 mb-8">
          {post.excerpt}
        </p>

        <article className="bg-surface-card border border-line-hairline rounded-2xl p-6 sm:p-10">
          <MarkdownRenderer markdown={post.body} />
        </article>
      </div>
    </section>
  );
}
