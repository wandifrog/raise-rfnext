"use client";

import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import {
  type EventStatus,
  eventStatusLabels,
  getEventStatus,
  type WeeklyEvent,
} from "@/lib/schedule";
import { cn } from "@/lib/utils";

const statusStyles: Record<EventStatus, string> = {
  upcoming:
    "border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan shadow-[0_0_12px_color-mix(in_oklch,var(--neon-cyan)_30%,transparent)]",
  ongoing:
    "border-emerald-400/60 bg-emerald-400/10 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.35)]",
  finished: "border-border bg-muted/40 text-muted-foreground",
};

/**
 * Live status badge for a weekly event — Upcoming / Ongoing / Finished,
 * derived from the current WIB week and refreshed automatically.
 */
export function EventStatusBadge({
  event,
  className,
}: {
  event: WeeklyEvent;
  className?: string;
}) {
  const [status, setStatus] = useState<EventStatus | null>(null);

  useEffect(() => {
    // 1s tick keeps the badge in lockstep with CountdownTimer at event boundaries.
    const update = () => setStatus(getEventStatus(event, Date.now()));
    update();
    const id = setInterval(update, 1_000);
    return () => clearInterval(id);
  }, [event]);

  if (status === null) {
    return (
      <Badge
        variant="outline"
        className={cn("border-border text-muted-foreground", className)}
      >
        …
      </Badge>
    );
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 font-semibold tracking-wider uppercase",
        statusStyles[status],
        className,
      )}
    >
      {status === "ongoing" && (
        <span className="size-1.5 animate-pulse rounded-full bg-emerald-300" />
      )}
      {eventStatusLabels[status]}
    </Badge>
  );
}
