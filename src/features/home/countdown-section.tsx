import { CalendarDays, MapPin } from "lucide-react";

import { CountdownTimer } from "@/components/shared/countdown-timer";
import { EventStatusBadge } from "@/components/shared/event-status-badge";
import { GlowCard } from "@/components/shared/glow-card";
import { Reveal } from "@/components/shared/motion-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { formatEventDay, formatEventTime, weeklyEvents } from "@/lib/schedule";
import { cn } from "@/lib/utils";

const FEATURED: { id: string; accent: "cyan" | "purple" }[] = [
  { id: "guild-raid", accent: "cyan" },
  { id: "guild-expedition", accent: "purple" },
];

/** Realtime countdown panels for the two mandatory Sunday events. */
export function CountdownSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Next Deployment"
          title="Event Countdown"
          description="Countdown to the weekly mandatory events. Prep your gear and stand by in the Discord voice channel before the event starts."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {FEATURED.map(({ id, accent }, index) => {
            const event = weeklyEvents.find((entry) => entry.id === id);
            if (!event) return null;
            const isCyan = accent === "cyan";
            return (
              <Reveal key={id} delay={index * 0.12}>
                <GlowCard
                  accent={accent}
                  corners
                  hover={false}
                  className="flex h-full flex-col gap-6 p-6 md:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3
                      className={cn(
                        "font-heading text-xl font-bold tracking-wider uppercase sm:text-2xl",
                        isCyan
                          ? "text-neon-cyan glow-text-cyan"
                          : "text-neon-purple glow-text-purple",
                      )}
                    >
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-2">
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
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <CalendarDays
                        className={cn(
                          "size-4",
                          isCyan ? "text-neon-cyan" : "text-neon-purple",
                        )}
                        aria-hidden
                      />
                      <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase">
                        {formatEventDay(event)} • {formatEventTime(event)}
                      </span>
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin
                        className={cn(
                          "size-4",
                          isCyan ? "text-neon-cyan" : "text-neon-purple",
                        )}
                        aria-hidden
                      />
                      {event.location}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground md:text-base">
                    {event.description}
                  </p>

                  <div className="mt-auto">
                    <CountdownTimer event={event} accent={accent} />
                  </div>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
