"use client";

import { useRef, useState } from "react";
import { Bold, Heading2, Heading3, List, Table } from "lucide-react";
import MarkdownRenderer from "@/components/shared/MarkdownRenderer";

const toolbarButtons = [
  {
    label: "Bold",
    title: "Bold",
    Icon: Bold,
    action: () => ({ prefix: "**", suffix: "**" }),
  },
  {
    label: "Heading",
    title: "Heading (H2)",
    Icon: Heading2,
    action: () => ({ prefix: "## ", suffix: "\n\n" }),
  },
  {
    label: "Subheading",
    title: "Subheading (H3)",
    Icon: Heading3,
    action: () => ({ prefix: "### ", suffix: "\n\n" }),
  },
  {
    label: "Bullet list",
    title: "Bullet list",
    Icon: List,
    action: () => ({ prefix: "- ", suffix: "" }),
  },
  {
    label: "Table",
    title: "Insert table",
    Icon: Table,
    action: () => ({
      prefix:
        "| Header 1 | Header 2 | Header 3 |\n| --- | --- | --- |\n| Cell | Cell | Cell |\n",
      suffix: "",
    }),
  },
] as const;

export default function MarkdownEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showPreview, setShowPreview] = useState(false);

  function applyAction(
    action: (sel: { start: number; end: number; text: string }) => {
      prefix: string;
      suffix: string;
    }
  ) {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = value.slice(start, end);
    const { prefix, suffix } = action({ start, end, text });
    const next = value.slice(0, start) + prefix + text + suffix + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      const newPos = start + prefix.length + text.length;
      el.setSelectionRange(newPos, newPos);
    });
  }

  return (
    <div className="border border-line-hairline rounded-xl overflow-hidden bg-surface-card">
      <div className="flex items-center gap-1 border-b border-line-hairline px-3 py-2 bg-surface-page flex-wrap">
        {toolbarButtons.map(({ label, title, Icon, action }) => (
          <button
            key={label}
            type="button"
            title={title}
            aria-label={label}
            onClick={() => applyAction(action)}
            className="w-8 h-8 rounded-lg grid place-items-center text-ink-secondary hover:bg-surface-raised hover:text-ink-primary transition-colors duration-150"
          >
            <Icon className="w-4 h-4" strokeWidth={1.5} />
          </button>
        ))}

        <div className="flex-1" />

        <div className="flex items-center gap-1 bg-surface-card border border-line-hairline rounded-lg p-0.5">
          {[
            { id: "edit", label: "Edit" },
            { id: "preview", label: "Preview" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setShowPreview(t.id === "preview")}
              className={`px-3 h-7 rounded-md text-[12.5px] font-medium transition-colors duration-150 ${
                (t.id === "preview") === showPreview
                  ? "bg-accent-blue text-white"
                  : "text-ink-muted hover:text-ink-primary"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {showPreview ? (
        <div className="p-6 max-h-[520px] overflow-y-auto">
          {value.trim() ? (
            <MarkdownRenderer markdown={value} />
          ) : (
            <p className="text-ink-muted text-[14px]">
              Nothing to preview yet. Switch to Edit to start writing.
            </p>
          )}
        </div>
      ) : (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write your article in Markdown…"
          className="w-full min-h-[420px] bg-surface-card border-0 outline-none p-6 text-[14.5px] leading-relaxed text-ink-primary resize-y font-sans placeholder:text-ink-muted"
        />
      )}
    </div>
  );
}
