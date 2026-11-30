import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import PageBanner from "@/components/shared/PageBanner";
import { getBlogPosts } from "@/lib/blogs";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getBlogPosts();

  const categoryCounts = posts.reduce<Record<string, number>>((acc, post) => {
    const key = post.category || "General";
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  const categories = Object.entries(categoryCounts).map(([name, count]) => ({
    name,
    count,
  }));

  const latestPosts = posts.slice(0, 4);

  return (
    <>
      <PageBanner
        title="Clinic journal"
        crumb="Blog"
        subtitle="Practical notes on physiotherapy, pain management, posture, and safe return to movement."
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main feed */}
            <div className="lg:col-span-8 space-y-6">
              {posts.length === 0 ? (
                <div className="bg-surface-card border border-line-hairline rounded-2xl p-12 text-center">
                  <h2 className="text-[18px] font-medium text-ink-primary mb-2">
                    No articles published yet
                  </h2>
                  <p className="text-[14px] text-ink-muted">
                    Check back soon for clinic guides and rehabilitation notes.
                  </p>
                </div>
              ) : (
                posts.map(({ title, slug, category, date, excerpt }, idx) => (
                  <article
                    key={slug}
                    className="bg-surface-card border border-line-hairline rounded-2xl p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono tabular-nums text-[12px] text-ink-muted">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="bg-accent-blue-soft text-accent-blue rounded-md px-2.5 py-0.5 text-[12px] font-medium">
                          {category}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[12px] text-ink-muted">
                        <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {date}
                      </span>
                    </div>

                    <Link href={`/blog/${slug}`} className="block group">
                      <h2 className="text-[20px] sm:text-[22px] font-medium text-ink-primary leading-snug mb-2.5 group-hover:text-accent-blue transition-colors duration-150">
                        {title}
                      </h2>
                      <p className="text-[14.5px] text-ink-secondary leading-relaxed mb-5">
                        {excerpt}
                      </p>
                    </Link>

                    <Link
                      href={`/blog/${slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent-blue hover:text-accent-blue-hover transition-colors duration-150"
                    >
                      Read article
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </Link>
                  </article>
                ))
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Categories */}
              <div className="bg-surface-card border border-line-hairline rounded-2xl p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="clinical-rule" aria-hidden="true">
                    <span className="clinical-rule-blue" />
                    <span className="clinical-rule-green" />
                  </span>
                  <h3 className="text-[14px] font-medium text-ink-primary">
                    Categories
                  </h3>
                </div>
                {categories.length === 0 ? (
                  <p className="text-[13px] text-ink-muted">No categories yet.</p>
                ) : (
                  <div className="divide-y divide-line-hairline">
                    {categories.map(({ name, count }) => (
                      <div
                        key={name}
                        className="flex justify-between items-center py-2.5 text-[13.5px]"
                      >
                        <span className="flex items-center gap-2 text-ink-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-vitality shrink-0" />
                          {name}
                        </span>
                        <span className="font-mono tabular-nums text-ink-muted text-[12px]">
                          {count}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Latest posts */}
              <div className="bg-surface-card border border-line-hairline rounded-2xl p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="clinical-rule" aria-hidden="true">
                    <span className="clinical-rule-blue" />
                    <span className="clinical-rule-green" />
                  </span>
                  <h3 className="text-[14px] font-medium text-ink-primary">
                    Latest articles
                  </h3>
                </div>
                {latestPosts.length === 0 ? (
                  <p className="text-[13px] text-ink-muted">No articles yet.</p>
                ) : (
                  <div className="divide-y divide-line-hairline">
                    {latestPosts.map(({ title, slug, date }) => (
                      <Link
                        key={slug}
                        href={`/blog/${slug}`}
                        className="block py-3 first:pt-0 last:pb-0 group"
                      >
                        <h4 className="text-[14px] font-medium text-ink-primary group-hover:text-accent-blue transition-colors duration-150 leading-snug mb-1">
                          {title}
                        </h4>
                        <span className="font-mono tabular-nums text-[12px] text-ink-muted">
                          {date}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
