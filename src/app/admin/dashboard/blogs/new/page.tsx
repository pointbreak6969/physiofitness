import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { verifySession, SESSION_COOKIE } from "@/lib/session";
import BlogForm from "../BlogForm";

export const dynamic = "force-dynamic";

export default async function NewBlogPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token || !(await verifySession(token))) {
    redirect("/admin/login");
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
            Create new article
          </h1>
          <p className="text-[14px] text-ink-muted mt-1">
            Publish a new post directly to the clinic journal
          </p>
        </div>
        <div className="bg-surface-card border border-line-hairline rounded-2xl p-6 sm:p-8">
          <BlogForm />
        </div>
      </main>
    </div>
  );
}
