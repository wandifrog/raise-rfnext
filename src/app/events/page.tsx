import { Clock } from "lucide-react";
import type { Metadata } from "next";

import { GlowCard } from "@/components/shared/glow-card";
import { Reveal } from "@/components/shared/motion-primitives";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { EventsTimeline } from "@/features/events/events-timeline";
import { StatusLegend } from "@/features/events/status-legend";

export const metadata: Metadata = {
  title: "Guild Events",
  description:
    "The complete weekly event schedule for Guild RAISE — Guild Raid, Guild Expedition, Guild War, and PvP Training. All times in WIB (UTC+7) with live status and realtime countdowns.",
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <PageHeader
        eyebrow="Battle Schedule"
        title="Guild Events"
        description="The complete weekly event schedule for Guild RAISE in WIB. Track live status, countdowns, and the location of every event — don't be late to the battlefield."
      />

      <Reveal delay={0.1}>
        <GlowCard
          accent="cyan"
          hover={false}
          className="mx-auto mb-10 flex max-w-5xl items-center gap-4 p-4 sm:p-5 md:mb-14"
        >
          <span
            aria-hidden
            className="glass flex size-10 shrink-0 items-center justify-center rounded-lg neon-border-cyan"
          >
            <Clock className="size-5 text-neon-cyan" />
          </span>
          <p className="text-sm text-foreground sm:text-base">
            All times are in WIB (UTC+7). Be on standby in Discord 15 minutes
            before each event.
          </p>
        </GlowCard>
      </Reveal>

      <section aria-label="Weekly timeline">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Weekly Rotation"
            title="Weekly Timeline"
            description="Event rotation from Monday through Sunday. Status and countdowns on every card update automatically in realtime and reset each week."
            align="left"
          />
        </div>
        <EventsTimeline />
      </section>

      <section aria-label="Status legend" className="mt-16 md:mt-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Status Intel"
            title="Status Legend"
            description="What each status badge on the timeline above means."
            align="left"
          />
        </div>
        <Reveal delay={0.1}>
          <StatusLegend />
        </Reveal>
      </section>
    </div>
  );
}
