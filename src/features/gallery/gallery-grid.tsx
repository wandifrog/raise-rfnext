"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Stagger, StaggerItem } from "@/components/shared/motion-primitives";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { galleryItems } from "@/lib/guild-data";
import { cn } from "@/lib/utils";

const ALL_CATEGORY = "All";

const categories = [
  ALL_CATEGORY,
  ...Array.from(new Set(galleryItems.map((item) => item.category))),
];

export function GalleryGrid() {
  const [category, setCategory] = useState<string>(ALL_CATEGORY);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () =>
      category === ALL_CATEGORY
        ? galleryItems
        : galleryItems.filter((item) => item.category === category),
    [category],
  );

  const activeItem = activeIndex === null ? null : filteredItems[activeIndex];
  const total = filteredItems.length;

  const showPrev = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? null : (index - 1 + total) % total,
    );
  }, [total]);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index === null ? null : (index + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, showPrev, showNext]);

  return (
    <section aria-label="Guild gallery">
      <fieldset
        aria-label="Gallery category filter"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {categories.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setCategory(cat);
                setActiveIndex(null);
              }}
              className={cn(
                "glass cursor-pointer rounded-full px-4 py-1.5 font-heading text-[11px] font-semibold tracking-[0.25em] uppercase transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                active
                  ? "neon-border-cyan text-neon-cyan text-glow-cyan"
                  : "text-muted-foreground hover:border-neon-cyan/40 hover:text-foreground",
              )}
            >
              {cat}
            </button>
          );
        })}
      </fieldset>

      <Stagger
        key={category}
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredItems.map((item, index) => {
          const cyan = index % 2 === 0;
          return (
            <StaggerItem key={item.id}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${item.title}`}
                className={cn(
                  "group relative block w-full cursor-pointer overflow-hidden rounded-xl glass text-left transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                  cyan
                    ? "hover:border-neon-cyan/50 hover:glow-cyan"
                    : "hover:border-neon-purple/50 hover:glow-purple",
                )}
              >
                <span className="relative block aspect-video w-full">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105"
                  />
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-background/95 via-background/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 flex-col items-start gap-1.5 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="font-heading text-sm font-bold tracking-wider text-foreground uppercase">
                    {item.title}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2.5 py-0.5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase",
                      cyan
                        ? "border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan"
                        : "border-neon-purple/40 bg-neon-purple/10 text-neon-purple",
                    )}
                  >
                    {item.category}
                  </span>
                </span>
              </button>
            </StaggerItem>
          );
        })}
      </Stagger>

      <Dialog
        open={activeItem !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent className="glass-strong neon-border-cyan max-w-5xl bg-transparent p-4 ring-0 sm:max-w-5xl sm:p-6">
          {activeItem && activeIndex !== null && (
            <>
              <div className="flex flex-col gap-1.5 pr-10">
                <DialogTitle className="font-heading text-base font-bold tracking-wider uppercase sm:text-lg">
                  {activeItem.title}
                </DialogTitle>
                <DialogDescription className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-2.5 py-0.5 font-heading text-[10px] font-semibold tracking-[0.2em] text-neon-cyan uppercase">
                    {activeItem.category}
                  </span>
                  <span>Guild Raise Archives</span>
                </DialogDescription>
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border/60">
                <Image
                  key={activeItem.id}
                  src={activeItem.src}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>

              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous image"
                  onClick={showPrev}
                  className="border-neon-cyan/30 hover:border-neon-cyan/60 hover:text-neon-cyan"
                >
                  <ChevronLeft />
                </Button>
                <span className="font-heading text-xs tracking-[0.3em] text-muted-foreground uppercase tabular-nums">
                  {activeIndex + 1} / {total}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Next image"
                  onClick={showNext}
                  className="border-neon-cyan/30 hover:border-neon-cyan/60 hover:text-neon-cyan"
                >
                  <ChevronRight />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
