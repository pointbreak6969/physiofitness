"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import MarkdownEditor from "./MarkdownEditor";

function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

export default function BlogForm({
  initial,
}: {
  initial?: {
    id: string;
    title: string;
    slug: string;
    category: string;
    date: string;
    excerpt: string;
    body: string;
  };
}) {
  const router = useRouter();
  const isEdit = !!initial;
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(false);
  const [category, setCategory] = useState(initial?.category ?? "Blog");
  const [date, setDate] = useState(
    initial?.date ?? new Date().toISOString().slice(0, 10)
  );
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [isPending, setIsPending] = useState(false);

  function handleTitle(v: string) {
    setTitle(v);
    if (!slugTouched) setSlug(slugify(v));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !slug.trim() || !excerpt.trim() || !body.trim()) {
      toast.error("Title, slug, excerpt, and body are required.");
      return;
    }
    setIsPending(true);
    const payload = { title, slug, category, date, excerpt, body };

    try {
      const endpoint = isEdit ? `/api/blogs/${initial.slug}` : "/api/blogs";
      const res = await fetch(endpoint, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save blog");
      }
      toast.success(
        isEdit ? "Article updated successfully." : "Article published."
      );
      router.push("/admin/dashboard/blogs");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save blog.");
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2">
          <label className="block text-[13px] font-medium text-ink-secondary mb-1.5">
            Title
          </label>
          <input
            value={title}
            onChange={(e) => handleTitle(e.target.value)}
            placeholder="Article title"
            className="w-full h-10 bg-surface-page border border-line-hairline rounded-lg px-3.5 text-[14px] text-ink-primary outline-none focus:border-accent-blue focus:bg-surface-card transition-colors duration-150"
          />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-ink-secondary mb-1.5">
            Slug
          </label>
          <input
            value={slug}
            onChange={(e) => {
              setSlug(slugify(e.target.value));
              setSlugTouched(true);
            }}
            placeholder="article-url-slug"
            className="w-full h-10 bg-surface-page border border-line-hairline rounded-lg px-3.5 font-mono text-[13.5px] text-ink-primary outline-none focus:border-accent-blue focus:bg-surface-card transition-colors duration-150"
          />
          <p className="text-[12px] text-ink-muted mt-1">
            Auto-generated from title. Editable.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[13px] font-medium text-ink-secondary mb-1.5">
              Category
            </label>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-10 bg-surface-page border border-line-hairline rounded-lg px-3.5 text-[14px] text-ink-primary outline-none focus:border-accent-blue focus:bg-surface-card transition-colors duration-150"
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium text-ink-secondary mb-1.5">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-10 bg-surface-page border border-line-hairline rounded-lg px-3.5 font-mono text-[13.5px] text-ink-primary outline-none focus:border-accent-blue focus:bg-surface-card transition-colors duration-150"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-[13px] font-medium text-ink-secondary mb-1.5">
          Excerpt
        </label>
        <textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          rows={3}
          placeholder="Short summary shown on the blog listing page"
          className="w-full bg-surface-page border border-line-hairline rounded-lg p-3.5 text-[14px] text-ink-primary outline-none focus:border-accent-blue focus:bg-surface-card transition-colors duration-150 resize-y"
        />
      </div>

      <div>
        <label className="block text-[13px] font-medium text-ink-secondary mb-1.5">
          Body (Markdown)
        </label>
        <MarkdownEditor value={body} onChange={setBody} />
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg px-5 h-10 text-[13.5px] font-medium transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isPending
            ? "Saving…"
            : isEdit
              ? "Update article"
              : "Publish article"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/dashboard/blogs")}
          className="inline-flex items-center justify-center gap-2 bg-surface-page border border-line-hairline text-ink-primary rounded-lg px-5 h-10 text-[13.5px] font-medium hover:bg-surface-raised transition-colors duration-150"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
