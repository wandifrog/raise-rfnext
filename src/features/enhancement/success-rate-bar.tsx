import { cn } from "@/lib/utils";

type RateTier = {
  text: string;
  bar: string;
};

/** Color tier for a success rate: emerald → cyan → amber → red as it drops. */
function getRateTier(rate: number): RateTier {
  if (rate >= 70) {
    return {
      text: "text-emerald-400",
      bar: "from-emerald-500 to-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.55)]",
    };
  }
  if (rate >= 40) {
    return {
      text: "text-neon-cyan",
      bar: "from-neon-blue to-neon-cyan shadow-[0_0_8px_rgba(34,211,238,0.55)]",
    };
  }
  if (rate >= 15) {
    return {
      text: "text-amber-400",
      bar: "from-amber-500 to-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.5)]",
    };
  }
  return {
    text: "text-red-400",
    bar: "from-red-600 to-red-400 shadow-[0_0_8px_rgba(248,113,113,0.55)]",
  };
}

type SuccessRateBarProps = {
  rate: number;
};

/** Percentage readout + slim gradient meter for the enhancement table. */
export function SuccessRateBar({ rate }: SuccessRateBarProps) {
  const tier = getRateTier(rate);
  return (
    <div className="flex w-40 items-center gap-3 sm:w-56">
      <span
        className={cn(
          "w-12 shrink-0 font-heading text-sm font-bold tabular-nums",
          tier.text,
        )}
      >
        {rate}%
      </span>
      <div
        aria-hidden
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted/60"
      >
        <div
          className={cn("h-full rounded-full bg-gradient-to-r", tier.bar)}
          style={{ width: `${rate}%` }}
        />
      </div>
    </div>
  );
}
