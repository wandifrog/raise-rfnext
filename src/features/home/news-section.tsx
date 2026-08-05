import { ArrowRight, CalendarDays } from "lucide-react";
import Link from "next/link";

import { GlowCard } from "@/components/shared/glow-card";
import {
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  categoryBadgeStyles,
  formatNewsDate,
} from "@/features/news/news-utils";
import { newsItems } from "@/lib/guild-data";

/** The three most recent news items as cards. */
export function NewsSection() {
  const latest = newsItems.slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Intel Feed"
          title="Latest News"
          description="The latest updates on Guild War, raids, patches, and official guild announcements."
        />
        <Stagger className="grid gap-6 md:grid-cols-3">
          {latest.map((item, index) => (
            <StaggerItem key={item.slug} className="h-full">
              <GlowCard
                accent={index % 2 === 0 ? "cyan" : "purple"}
                className="flex h-full flex-col gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge
                    variant="outline"
                    className={`font-semibold tracking-wider uppercase ${categoryBadgeStyles[item.category]}`}
                  >
                    {item.category}
                  </Badge>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarDays className="size-3" aria-hidden />
                    <time dateTime={item.date}>
                      {formatNewsDate(item.date)}
                    </time>
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold tracking-wider text-foreground uppercase md:text-lg">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.excerpt}</p>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-8 flex justify-center">
          <Button
            size="lg"
            variant="outline"
            className="h-11 border-neon-purple/50 bg-transparent px-6 font-heading text-base font-bold tracking-wider text-neon-purple uppercase hover:bg-neon-purple/10 hover:text-neon-purple dark:border-neon-purple/50 dark:bg-transparent dark:hover:bg-neon-purple/10"
            render={<Link href="/news" />}
          >
            View All News
            <ArrowRight aria-hidden />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
