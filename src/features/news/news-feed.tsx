"use client";

import { CalendarDays, ChevronRight, Radio, Zap } from "lucide-react";
import { useState } from "react";

import { GlowCard } from "@/components/shared/glow-card";
import { Stagger, StaggerItem } from "@/components/shared/motion-primitives";
import { Badge } from "@/components/ui/badge";
import {
  categoryBadgeStyles,
  formatNewsDate,
} from "@/features/news/news-utils";
import { type NewsCategory, type NewsItem, newsItems } from "@/lib/guild-data";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "War", "Raid", "Update", "Recruitment"] as const;

type NewsFilter = (typeof FILTERS)[number];

const activeChipStyles: Record<NewsFilter, string> = {
  All: "border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan glow-cyan",
  War: "border-neon-magenta/50 bg-neon-magenta/10 text-neon-magenta",
  Raid: "border-neon-purple/50 bg-neon-purple/10 text-neon-purple glow-purple",
  Update: "border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan glow-cyan",
  Recruitment: "border-emerald-400/50 bg-emerald-400/10 text-emerald-400",
};

export function NewsFeed() {
  const [filter, setFilter] = useState<NewsFilter>("All");

  const visibleItems =
    filter === "All"
      ? newsItems
      : newsItems.filter((item) => item.category === filter);
  const [featured, ...rest] = visibleItems;

  return (
    <section aria-label="Guild news feed">
      <fieldset className="mb-8 flex flex-wrap items-center justify-center gap-2">
        <legend className="sr-only">Filter news by category</legend>
        {FILTERS.map((option) => {
          const active = filter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={active}
              className={cn(
                "glass cursor-pointer rounded-full border px-4 py-1.5 font-heading text-[11px] font-semibold tracking-[0.2em] uppercase transition-all",
                active
                  ? activeChipStyles[option]
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
              )}
            >
              {option}
            </button>
          );
        })}
      </fieldset>

      {featured ? (
        <Stagger key={filter} className="grid gap-5 md:grid-cols-2">
          <StaggerItem className="md:col-span-2">
            <FeaturedNewsCard item={featured} />
          </StaggerItem>
          {rest.map((item, index) => (
            <StaggerItem key={item.slug}>
              <NewsCard
                item={item}
                accent={index % 2 === 0 ? "purple" : "cyan"}
              />
            </StaggerItem>
          ))}
        </Stagger>
      ) : (
        <GlowCard accent="none" hover={false} className="py-12 text-center">
          <p className="text-muted-foreground">
            No transmissions in this category yet. Stay tuned, Commander.
          </p>
        </GlowCard>
      )}
    </section>
  );
}

function CategoryBadge({ category }: { category: NewsCategory }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-heading text-[10px] font-semibold tracking-[0.2em] uppercase",
        categoryBadgeStyles[category],
      )}
    >
      {category}
    </Badge>
  );
}

function NewsDate({ date }: { date: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
      <CalendarDays aria-hidden className="size-3.5" />
      <time dateTime={date}>{formatNewsDate(date)}</time>
    </span>
  );
}

function FeaturedNewsCard({ item }: { item: NewsItem }) {
  return (
    <GlowCard accent="cyan" corners className="p-6 md:p-8">
      <article className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-heading text-[10px] font-semibold tracking-[0.25em] text-neon-cyan uppercase">
              <Radio aria-hidden className="size-3.5 animate-pulse" />
              Latest Transmission
            </span>
            <CategoryBadge category={item.category} />
            <NewsDate date={item.date} />
          </div>
          <h2 className="text-glow-cyan mt-4 font-heading text-xl font-bold tracking-wider uppercase sm:text-2xl md:text-3xl">
            {item.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            {item.excerpt}
          </p>
        </div>
        <ul className="glass space-y-3 rounded-lg border border-neon-cyan/20 p-5">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5 text-sm">
              <Zap
                aria-hidden
                className="mt-0.5 size-4 shrink-0 text-neon-cyan"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </article>
    </GlowCard>
  );
}

function NewsCard({
  item,
  accent,
}: {
  item: NewsItem;
  accent: "cyan" | "purple";
}) {
  return (
    <GlowCard accent={accent} className="h-full">
      <article className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <CategoryBadge category={item.category} />
          <NewsDate date={item.date} />
        </div>
        <h2 className="mt-4 font-heading text-base font-bold tracking-wider uppercase sm:text-lg">
          {item.title}
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">{item.excerpt}</p>
        <ul className="mt-4 space-y-2 border-t border-border/60 pt-4">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2 text-sm">
              <ChevronRight
                aria-hidden
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  accent === "purple" ? "text-neon-purple" : "text-neon-cyan",
                )}
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </article>
    </GlowCard>
  );
}
