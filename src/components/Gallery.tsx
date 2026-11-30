"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Gallery({ images }: { images: string[] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight")
        setLightbox((i) => ((i ?? 0) + 1) % images.length);
      if (e.key === "ArrowLeft")
        setLightbox((i) => ((i ?? 0) - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, images.length]);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setLightbox(i)}
            className="group relative w-full overflow-hidden rounded-xl cursor-zoom-in block border border-line-hairline bg-surface-card p-1 hover:border-accent-blue/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/40"
            aria-label={`Open clinic photo ${i + 1}`}
          >
            <div className="aspect-[4/3] relative overflow-hidden rounded-lg bg-surface-raised">
              <Image
                src={src}
                alt={`PhysioFitness clinic interior ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 32vw, 48vw"
                className="object-cover group-hover:opacity-95 transition-opacity duration-150"
                loading="lazy"
              />
            </div>
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-surface-dark/95 flex items-center justify-center p-4 sm:p-10"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Clinic photo gallery"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 text-ink-on-dark-muted hover:text-white w-10 h-10 grid place-items-center rounded-lg bg-white/10 hover:bg-white/15 transition-colors duration-150"
            aria-label="Close"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => ((i ?? 0) - 1 + images.length) % images.length);
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-ink-on-dark-muted hover:text-white w-10 h-10 grid place-items-center rounded-lg bg-white/10 hover:bg-white/15 transition-colors duration-150"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <div
            className="relative w-full max-w-5xl h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightbox]}
              alt={`PhysioFitness clinic interior ${lightbox + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => ((i ?? 0) + 1) % images.length);
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-ink-on-dark-muted hover:text-white w-10 h-10 grid place-items-center rounded-lg bg-white/10 hover:bg-white/15 transition-colors duration-150"
            aria-label="Next photo"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-ink-on-dark-muted text-[13px] font-mono tabular-nums">
            {lightbox + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  );
}
