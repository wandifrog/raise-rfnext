import { CalendarDays, Clock, MapPin } from "lucide-react";

import { CountdownTimer } from "@/components/shared/countdown-timer";
import { EventStatusBadge } from "@/components/shared/event-status-badge";
import { GlowCard } from "@/components/shared/glow-card";
import { Stagger, StaggerItem } from "@/components/shared/motion-primitives";
import { Badge } from "@/components/ui/badge";
import {
  formatEventDay,
  formatEventTime,
  type WeeklyEvent,
  weeklyEvents,
} from "@/lib/schedule";
import { cn } from "@/lib/utils";

/**
 * weeklyEvents ordered within the Monday→Sunday WIB week (Monday = 0 …
 * Sunday = 6), then by start time for events on the same day.
 */
const timelineEvents: WeeklyEvent[] = [...weeklyEvents].sort((a, b) => {
  const posA = (a.day + 6) % 7;
  const posB = (b.day + 6) % 7;
  if (posA !== posB) return posA - posB;
  return a.hour * 60 + a.minute - (b.hour * 60 + b.minute);
});

type Accent = "cyan" | "purple";

function accentFor(index: number): Accent {
  return index % 2 === 0 ? "cyan" : "purple";
}

/**
 * Vertical neon timeline of all weekly guild events. Status badges and
 * countdowns inside each card are live client components; the timeline
 * itself renders on the server.
 */
export function EventsTimeline() {
  return (
    <div className="relative mx-auto max-w-5xl">
      <div
        aria-hidden
        className="absolute inset-y-2 left-4 w-px bg-gradient-to-b from-neon-cyan via-neon-blue to-neon-purple sm:left-5"
      />
      <Stagger className="space-y-8 md:space-y-10">
        {timelineEvents.map((event, index) => {
          const accent = accentFor(index);
          return (
            <StaggerItem key={event.id} className="relative pl-10 sm:pl-14">
              <span
                aria-hidden
                className={cn(
                  "absolute top-8 left-4 z-10 flex size-4 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-background sm:left-5",
                  accent === "cyan"
                    ? "border-neon-cyan glow-cyan"
                    : "border-neon-purple glow-purple",
                )}
              >
                <span
                  className={cn(
                    "size-1.5 animate-pulse rounded-full",
                    accent === "cyan" ? "bg-neon-cyan" : "bg-neon-purple",
                  )}
                />
              </span>

              <GlowCard accent={accent} corners>
                <article
                  aria-labelledby={`event-${event.id}-title`}
                  className="flex flex-col gap-6 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        id={`event-${event.id}-title`}
                        className={cn(
                          "font-heading text-lg font-bold tracking-wider uppercase sm:text-xl",
                          accent === "cyan"
                            ? "text-neon-cyan text-glow-cyan"
                            : "text-neon-purple text-glow-purple",
                        )}
                      >
                        {event.title}
                      </h3>
                      <EventStatusBadge event={event} />
                      <Badge
                        variant="outline"
                        className={cn(
                          "font-semibold tracking-wider uppercase",
                          event.mandatory
                            ? "border-destructive/50 bg-destructive/10 text-destructive"
                            : "border-border bg-muted/40 text-muted-foreground",
                        )}
                      >
                        {event.mandatory ? "Mandatory" : "Optional"}
                      </Badge>
                    </div>

                    <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                      {event.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                      <li className="flex items-center gap-1.5">
                        <CalendarDays
                          aria-hidden
                          className={cn(
                            "size-4",
                            accent === "cyan"
                              ? "text-neon-cyan"
                              : "text-neon-purple",
                          )}
                        />
                        <span className="font-semibold text-foreground">
                          {formatEventDay(event)}
                        </span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Clock
                          aria-hidden
                          className={cn(
                            "size-4",
                            accent === "cyan"
                              ? "text-neon-cyan"
                              : "text-neon-purple",
                          )}
                        />
                        <span className="font-semibold tabular-nums text-foreground">
                          {formatEventTime(event)}
                        </span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <MapPin
                          aria-hidden
                          className={cn(
                            "size-4",
                            accent === "cyan"
                              ? "text-neon-cyan"
                              : "text-neon-purple",
                          )}
                        />
                        <span className="text-muted-foreground">
                          {event.location}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="w-full shrink-0 lg:w-80">
                    <p className="mb-2 font-heading text-[10px] font-semibold tracking-[0.3em] text-muted-foreground uppercase">
                      Next Event In
                    </p>
                    <CountdownTimer event={event} accent={accent} />
                  </div>
                </article>
              </GlowCard>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
