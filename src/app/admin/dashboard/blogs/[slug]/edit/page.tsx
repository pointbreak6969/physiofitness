import Link from "next/link";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { verifySession, SESSION_COOKIE } from "@/lib/session";
import { getBlogPostBySlug } from "@/lib/blogs";
import BlogForm from "../../BlogForm";

export const dynamic = "force-dynamic";

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token || !(await verifySession(token))) {
    redirect("/admin/login");
  }

  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-surface-page">
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <Link
            href="/admin/dashboard/blogs"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-muted hover:text-accent-blue transition-colors duration-150 mb-2"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to blog posts
          </Link>
          <h1 className="text-[28px] font-medium text-ink-primary">
            Edit article
          </h1>
          <p className="text-[14px] text-ink-muted mt-1">
            Updates go live immediately upon saving
          </p>
        </div>
        <div className="bg-surface-card border border-line-hairline rounded-2xl p-6 sm:p-8">
          <BlogForm
            initial={{
              id: post.id,
              title: post.title,
              slug: post.slug,
              category: post.category,
              date: post.date,
              excerpt: post.excerpt,
              body: post.body,
            }}
          />
        </div>
      </main>
    </div>
  );
}
