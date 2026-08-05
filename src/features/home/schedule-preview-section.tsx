import { ArrowRight, Clock, MapPin } from "lucide-react";
import Link from "next/link";

import { EventStatusBadge } from "@/components/shared/event-status-badge";
import { GlowCard } from "@/components/shared/glow-card";
import {
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatEventDay, formatEventTime, weeklyEvents } from "@/lib/schedule";
import { cn } from "@/lib/utils";

/** Position within the guild week (Monday = 0 … Sunday = 6). */
function weekPosition(day: number): number {
  return (day + 6) % 7;
}

/** Compact timeline of every weekly event, ordered Monday → Sunday. */
export function SchedulePreviewSection() {
  const sortedEvents = [...weeklyEvents].sort(
    (a, b) =>
      weekPosition(a.day) - weekPosition(b.day) ||
      a.hour - b.hour ||
      a.minute - b.minute,
  );

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Weekly Ops"
          title="Battle Schedule"
          description="Guild RAISE's weekly ops schedule. All times in WIB — event status resets automatically every week."
        />
        <Stagger>
          <GlowCard accent="none" hover={false} className="p-0">
            <ul className="divide-y divide-border/60">
              {sortedEvents.map((event, index) => {
                const isCyan = index % 2 === 0;
                return (
                  <li key={event.id}>
                    <StaggerItem className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-6 md:px-7">
                      <div className="flex items-center gap-3 sm:w-56 sm:shrink-0">
                        <span
                          aria-hidden
                          className={cn(
                            "size-2 rounded-full",
                            isCyan
                              ? "bg-neon-cyan glow-cyan"
                              : "bg-neon-purple glow-purple",
                          )}
                        />
                        <div>
                          <p
                            className={cn(
                              "font-heading text-sm font-bold tracking-[0.2em] uppercase",
                              isCyan ? "text-neon-cyan" : "text-neon-purple",
                            )}
                          >
                            {formatEventDay(event)}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="size-3" aria-hidden />
                            <span className="font-heading tracking-wider tabular-nums">
                              {formatEventTime(event)}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-heading text-sm font-semibold tracking-wider text-foreground uppercase md:text-base">
                          {event.title}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground md:text-sm">
                          <MapPin className="size-3" aria-hidden />
                          {event.location}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {event.mandatory && (
                          <Badge
                            variant="outline"
                            className="border-destructive/50 bg-destructive/10 font-semibold tracking-wider text-destructive uppercase"
                          >
                            Mandatory
                          </Badge>
                        )}
                        <EventStatusBadge event={event} />
                      </div>
                    </StaggerItem>
                  </li>
                );
              })}
            </ul>
          </GlowCard>
        </Stagger>

        <Reveal delay={0.15} className="mt-8 flex justify-center">
          <Button
            size="lg"
            variant="outline"
            className="h-11 border-neon-cyan/50 bg-transparent px-6 font-heading text-base font-bold tracking-wider text-neon-cyan uppercase hover:bg-neon-cyan/10 hover:text-neon-cyan dark:border-neon-cyan/50 dark:bg-transparent dark:hover:bg-neon-cyan/10"
            render={<Link href="/events" />}
          >
            View All Events
            <ArrowRight aria-hidden />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
