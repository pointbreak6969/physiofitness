import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowLeft, Plus } from "lucide-react";
import { verifySession, SESSION_COOKIE } from "@/lib/session";
import { getBlogPosts } from "@/lib/blogs";
import LogoutButton from "../LogoutButton";
import BlogList from "./BlogList";

export const dynamic = "force-dynamic";

export default async function BlogsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token || !(await verifySession(token))) {
    redirect("/admin/login");
  }

  const posts = await getBlogPosts();

  return (
    <div className="min-h-screen bg-surface-page">
      <header className="bg-surface-card border-b border-line-hairline sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <Image
              src="/asdf.png"
              alt="PhysioFitness"
              width={130}
              height={51}
              className="h-8 w-auto object-contain"
            />
            <span className="text-[13px] font-medium text-ink-muted border-l border-line-hairline pl-3">
              Admin
            </span>
          </Link>
          <LogoutButton />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/admin/dashboard"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-muted hover:text-accent-blue transition-colors duration-150 mb-2"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              Back to dashboard
            </Link>
            <h1 className="text-[28px] font-medium text-ink-primary">
              Manage blog posts
            </h1>
            <p className="text-[14px] text-ink-muted mt-1">
              Create, edit, and publish clinic articles
            </p>
          </div>
          <Link
            href="/admin/dashboard/blogs/new"
            className="inline-flex items-center gap-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg px-4 h-10 text-[13.5px] font-medium transition-colors duration-150 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" strokeWidth={1.5} />
            New article
          </Link>
        </div>

        <BlogList posts={posts} />
      </main>
    </div>
  );
}
