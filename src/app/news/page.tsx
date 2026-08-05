import { MessagesSquare } from "lucide-react";
import type { Metadata } from "next";

import { GlowCard } from "@/components/shared/glow-card";
import { Reveal } from "@/components/shared/motion-primitives";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { NewsFeed } from "@/features/news/news-feed";
import { site } from "@/lib/guild-data";

export const metadata: Metadata = {
  title: "Guild News",
  description:
    "The latest news from Guild RAISE in RF Online Next — Guild War results, raid schedules, patch updates, and recruitment info.",
};

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-16">
      <PageHeader
        eyebrow="Transmissions"
        title="Guild News"
        description="All the guild intel that matters in one feed — Guild War results, raid boss rotations, patch updates, and the latest recruitment info."
      />

      <NewsFeed />

      <Reveal delay={0.1} className="mt-14">
        <GlowCard
          accent="purple"
          corners
          hover={false}
          className="p-8 text-center md:p-12"
        >
          <span className="font-heading text-[11px] font-semibold tracking-[0.3em] text-neon-purple uppercase">
            Live Feed
          </span>
          <h2 className="text-glow-purple mt-3 font-heading text-2xl font-bold tracking-wider uppercase md:text-3xl">
            Real-Time Intel on Discord
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            The latest updates always drop on Discord first. Join the server for
            real-time war calls, raid reminders, and other key announcements.
          </p>
          <div className="mt-7 flex justify-center">
            <Button
              size="lg"
              className="h-11 px-6 text-base"
              render={
                <a
                  href={site.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessagesSquare aria-hidden className="size-5" />
                  Join Discord
                </a>
              }
            />
          </div>
        </GlowCard>
      </Reveal>
    </div>
  );
}
