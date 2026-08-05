"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import {
  getCountdownParts,
  getNextOccurrence,
  type WeeklyEvent,
} from "@/lib/schedule";
import { cn } from "@/lib/utils";

type CountdownTimerProps = {
  event: WeeklyEvent;
  accent?: "cyan" | "purple";
  className?: string;
};

const SEGMENT_LABELS = ["Days", "Hours", "Mins", "Secs"] as const;

/**
 * Realtime countdown to the next weekly occurrence of an event.
 * Renders skeleton segments until mounted to avoid hydration mismatch,
 * and automatically rolls over to next week once the event starts.
 */
export function CountdownTimer({
  event,
  accent = "cyan",
  className,
}: CountdownTimerProps) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const parts =
    now === null ? null : getCountdownParts(getNextOccurrence(event, now), now);
  const values =
    parts === null
      ? null
      : [parts.days, parts.hours, parts.minutes, parts.seconds];

  return (
    <div className={cn("grid grid-cols-4 gap-2 sm:gap-3", className)}>
      {SEGMENT_LABELS.map((label, i) => (
        <div
          key={label}
          className={cn(
            "glass flex flex-col items-center rounded-lg px-2 py-3 sm:px-4",
            accent === "cyan" ? "neon-border-cyan" : "neon-border-purple",
          )}
        >
          {values === null ? (
            <Skeleton className="h-8 w-10 sm:h-9" />
          ) : (
            <span
              className={cn(
                "font-heading text-2xl font-bold tabular-nums sm:text-3xl",
                accent === "cyan"
                  ? "text-neon-cyan glow-text-cyan"
                  : "text-neon-purple glow-text-purple",
              )}
            >
              {String(values[i]).padStart(2, "0")}
            </span>
          )}
          <span className="mt-1 text-[10px] font-semibold tracking-[0.25em] text-muted-foreground uppercase sm:text-xs">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
