"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { GalleryItem } from "@/data/gallery";

interface MediaLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function MediaLightbox({
  item,
  onClose,
  onPrev,
  onNext,
}: MediaLightboxProps) {
  useEffect(() => {
    if (!item) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#03070E]/92 p-3 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#081121] text-[#F2F4F8] lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close specimen lightbox"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(218,228,245,0.22)] bg-[#050A14]/85 text-[#F2F4F8] transition-colors active:scale-95 hover:border-[#DF8448]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Media Viewport */}
        <div className="relative flex min-h-[240px] flex-1 items-center justify-center bg-[#03070E] sm:min-h-[380px] lg:min-h-[540px]">
          {item.type === "video" ? (
            <video
              key={item.src}
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              loop
              playsInline
              className="max-h-[46dvh] w-full object-contain lg:max-h-[84dvh]"
            />
          ) : (
            <div className="relative h-[38dvh] min-h-[240px] w-full sm:h-[440px] lg:h-[560px]">
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-contain"
              />
            </div>
          )}

          {/* Desktop Side Prev / Next Overlay Controls (kept off mobile media surface so video controls stay clear) */}
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous item"
            className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm border border-[rgba(218,228,245,0.22)] bg-[#050A14]/80 text-[#F2F4F8] transition-colors hover:border-[#DF8448] lg:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next item"
            className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm border border-[rgba(218,228,245,0.22)] bg-[#050A14]/80 text-[#F2F4F8] transition-colors hover:border-[#DF8448] lg:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Metadata Sidebar */}
        <div className="flex w-full shrink-0 flex-col justify-between overflow-y-auto border-t border-[rgba(218,228,245,0.12)] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6 lg:w-88 lg:border-l lg:border-t-0">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DF8448]">
              {item.id} • {item.categoryLabel}
            </div>
            <h2 className="mt-1.5 font-display text-lg font-semibold text-[#F2F4F8] sm:mt-2 sm:text-xl">
              {item.title}
            </h2>
            <div className="mt-2 rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#050A14] px-3 py-2 font-mono text-xs text-[#F5AE7C]">
              {item.spec}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#9CA9BE] sm:mt-4 sm:text-sm">
              {item.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-[rgba(218,228,245,0.12)] px-2 py-0.5 font-mono text-[10px] text-[#9CA9BE]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-2.5 border-t border-[rgba(218,228,245,0.12)] pt-4 sm:mt-6 sm:pt-5">
            {item.inquiryGrade && (
              <Link
                href={`/quote?grade=${encodeURIComponent(item.inquiryGrade)}`}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors hover:bg-[#EA8E54]"
              >
                <span>Inquire: {item.inquiryGrade}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}

            {/* Mobile Thumb-Zone Prev / Next Footer Bar */}
            <div className="grid grid-cols-2 gap-2.5 lg:hidden">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] font-mono text-xs uppercase tracking-[0.1em] text-[#F2F4F8] active:border-[#DF8448]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] font-mono text-xs uppercase tracking-[0.1em] text-[#F2F4F8] active:border-[#DF8448]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
