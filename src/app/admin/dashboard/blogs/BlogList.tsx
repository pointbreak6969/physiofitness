"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Row = {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  excerpt: string;
};

export default function BlogList({ posts }: { posts: Row[] }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState<string | null>(null);

  async function handleDelete(p: Row) {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    setDeleting(p.id);
    try {
      const res = await fetch(`/api/blogs/${p.slug}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete");
      }
      toast.success("Article deleted.");
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete article."
      );
    } finally {
      setDeleting(null);
    }
  }

  if (posts.length === 0) {
    return (
      <div className="bg-surface-card border border-line-hairline rounded-2xl py-16 px-6 text-center">
        <p className="text-ink-muted text-[14px] mb-4">No blog posts yet.</p>
        <Link
          href="/admin/dashboard/blogs/new"
          className="inline-flex items-center gap-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg px-4 h-10 text-[13.5px] font-medium transition-colors duration-150"
        >
          Create first article
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-surface-card border border-line-hairline rounded-2xl overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-surface-page hover:bg-surface-page border-b border-line-hairline">
            <TableHead className="font-medium text-ink-muted text-[13px] w-[280px] px-4 py-3">
              Title
            </TableHead>
            <TableHead className="font-medium text-ink-muted text-[13px] px-4 py-3">
              Category
            </TableHead>
            <TableHead className="font-medium text-ink-muted text-[13px] w-[130px] px-4 py-3">
              Date
            </TableHead>
            <TableHead className="font-medium text-ink-muted text-[13px] px-4 py-3">
              Excerpt
            </TableHead>
            <TableHead className="font-medium text-ink-muted text-[13px] text-right w-[180px] px-4 py-3">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.map((p) => (
            <TableRow
              key={p.id}
              className="border-b border-line-hairline last:border-b-0 hover:bg-surface-page/70 transition-colors duration-150"
            >
              <TableCell className="font-medium text-ink-primary px-4 py-3.5">
                {p.title}
              </TableCell>
              <TableCell className="px-4 py-3.5">
                <span className="inline-block bg-accent-blue-soft text-accent-blue rounded-md px-2.5 py-0.5 text-[12px] font-medium">
                  {p.category}
                </span>
              </TableCell>
              <TableCell className="font-mono tabular-nums text-[12.5px] text-ink-muted px-4 py-3.5">
                {p.date}
              </TableCell>
              <TableCell className="text-[13.5px] text-ink-secondary max-w-[260px] px-4 py-3.5">
                <p className="truncate">{p.excerpt}</p>
              </TableCell>
              <TableCell className="text-right whitespace-nowrap px-4 py-3.5">
                <div className="inline-flex items-center gap-2">
                  <Link
                    href={`/admin/dashboard/blogs/${p.slug}/edit`}
                    className="inline-flex items-center bg-surface-page border border-line-hairline rounded-lg px-3 h-8 text-[12.5px] font-medium text-ink-primary hover:bg-surface-raised transition-colors duration-150"
                  >
                    Edit
                  </Link>
                  <Link
                    href={`/blog/${p.slug}`}
                    target="_blank"
                    className="inline-flex items-center bg-surface-page border border-line-hairline rounded-lg px-3 h-8 text-[12.5px] font-medium text-ink-primary hover:bg-surface-raised transition-colors duration-150"
                  >
                    View
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(p)}
                    disabled={deleting === p.id}
                    className="inline-flex items-center bg-destructive/10 text-destructive border border-destructive/20 rounded-lg px-3 h-8 text-[12.5px] font-medium hover:bg-destructive hover:text-white transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {deleting === p.id ? "…" : "Delete"}
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
