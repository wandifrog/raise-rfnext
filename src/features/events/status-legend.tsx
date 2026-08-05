import { GlowCard } from "@/components/shared/glow-card";
import { Badge } from "@/components/ui/badge";
import { type EventStatus, eventStatusLabels } from "@/lib/schedule";
import { cn } from "@/lib/utils";

type LegendEntry = {
  status: EventStatus;
  badgeClassName: string;
  withDot?: boolean;
  description: string;
};

/** Static replicas of the EventStatusBadge styles, for explanation only. */
const legendEntries: LegendEntry[] = [
  {
    status: "upcoming",
    badgeClassName:
      "border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan shadow-[0_0_12px_color-mix(in_oklch,var(--neon-cyan)_30%,transparent)]",
    description:
      "The event hasn't started yet in the current WIB week. Prep your gear, potions, and consumables now.",
  },
  {
    status: "ongoing",
    badgeClassName:
      "border-emerald-400/60 bg-emerald-400/10 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.35)]",
    withDot: true,
    description:
      "The event is live right now — rally to the location and join the Discord voice channel.",
  },
  {
    status: "finished",
    badgeClassName: "border-border bg-muted/40 text-muted-foreground",
    description:
      "This week's event is already over. Status resets automatically every Monday at 00:00 WIB.",
  },
];

/** Legend explaining the three live status badges on the timeline. */
export function StatusLegend() {
  return (
    <GlowCard accent="none" hover={false} className="mx-auto max-w-5xl">
      <dl className="grid gap-6 sm:grid-cols-3">
        {legendEntries.map((entry) => (
          <div key={entry.status}>
            <dt>
              <Badge
                variant="outline"
                className={cn(
                  "gap-1.5 font-semibold tracking-wider uppercase",
                  entry.badgeClassName,
                )}
              >
                {entry.withDot && (
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-300" />
                )}
                {eventStatusLabels[entry.status]}
              </Badge>
            </dt>
            <dd className="mt-2 text-sm text-muted-foreground">
              {entry.description}
            </dd>
          </div>
        ))}
      </dl>
    </GlowCard>
  );
}
