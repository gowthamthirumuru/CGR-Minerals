"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import {
  GALLERY_FILTER_TABS,
  GALLERY_ITEMS,
  GalleryItem,
} from "@/data/gallery";
import { cn } from "@/lib/utils";
import { MediaLightbox } from "./MediaLightbox";

export function GalleryArchiveClient() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeTab === "all") return true;
    if (activeTab === "photos") return item.type === "image";
    if (activeTab === "videos") return item.type === "video";
    return item.category === activeTab;
  });

  const selectedIndex = filteredItems.findIndex((i) => i.id === selectedId);
  const selectedItem: GalleryItem | null =
    selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  const handlePrev = () => {
    if (filteredItems.length === 0) return;
    const prevIdx =
      (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedId(filteredItems[prevIdx].id);
  };

  const handleNext = () => {
    if (filteredItems.length === 0) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedId(filteredItems[nextIdx].id);
  };

  return (
    <div>
      {/* Single-Row Horizontal Scrollable Pill Rail on Mobile -> Centered Wrap on Desktop */}
      <div className="no-scrollbar -mx-5 flex flex-nowrap items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-2.5 sm:px-0">
        {GALLERY_FILTER_TABS.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium transition-colors active:scale-95",
                active
                  ? "border-[#DF8448] bg-[#DF8448] font-semibold text-[#050A14]"
                  : "border-[rgba(218,228,245,0.16)] bg-[#0B1426] text-[#D0D8E6] hover:border-[#DF8448]/60 hover:text-[#F2F4F8]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 2-Column Mobile Density Grid -> 4-Column Desktop */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
        {filteredItems.map((item) => {
          const thumbSrc =
            item.type === "video" ? item.poster ?? item.src : item.src;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className="group overflow-hidden rounded-md border border-[rgba(218,228,245,0.12)] bg-[#0B1426] text-left transition-all active:scale-[0.98] hover:border-[#DF8448]/65"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#050A14]">
                <Image
                  src={thumbSrc}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 330px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.type === "video" && (
                  <div className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#DF8448] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-[#050A14] shadow-sm sm:right-3 sm:top-3 sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[10px]">
                    <Play className="h-2.5 w-2.5 fill-current sm:h-3 sm:w-3" aria-hidden="true" />
                    <span>{item.duration ?? "VIDEO"}</span>
                  </div>
                )}
              </div>

              <div className="p-3 sm:p-4">
                <h2 className="line-clamp-2 font-display text-xs font-semibold leading-snug text-[#F2F4F8] transition-colors group-hover:text-[#F5AE7C] sm:truncate sm:text-sm">
                  {item.title}
                </h2>
                <div className="mt-1.5 flex items-center justify-between gap-1.5 text-[11px] sm:text-xs">
                  <span className="truncate text-[#9CA9BE]">
                    {item.categoryLabel}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-[#DF8448] sm:text-[11px]">
                    {item.id}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <MediaLightbox
        item={selectedItem}
        onClose={() => setSelectedId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
