import { GlowCard } from "@/components/shared/glow-card";
import { Stagger, StaggerItem } from "@/components/shared/motion-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { guildStats } from "@/lib/guild-data";
import { cn } from "@/lib/utils";

/** Guild stats grid — the 5 headline numbers of the guild. */
export function StatsSection() {
  return (
    <section id="guild-stats" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Guild Status"
          title="Combat Overview"
          description="The latest power stats of Guild RAISE — updated every week after Guild War."
        />
        <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {guildStats.map((stat, index) => {
            const Icon = stat.icon;
            const isCyan = stat.accent === "cyan";
            return (
              <StaggerItem
                key={stat.id}
                className={cn(
                  index === guildStats.length - 1 && "col-span-2 sm:col-span-1",
                )}
              >
                <GlowCard
                  accent={stat.accent}
                  className="flex h-full flex-col items-center gap-4 p-5 text-center"
                >
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-lg",
                      isCyan
                        ? "bg-neon-cyan/10 text-neon-cyan neon-border-cyan"
                        : "bg-neon-purple/10 text-neon-purple neon-border-purple",
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p
                      className={cn(
                        "font-heading text-2xl font-bold tracking-wider tabular-nums uppercase sm:text-3xl",
                        isCyan
                          ? "text-neon-cyan glow-text-cyan"
                          : "text-neon-purple glow-text-purple",
                      )}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-2 font-heading text-[11px] font-semibold tracking-[0.2em] text-foreground uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {stat.hint}
                    </p>
                  </div>
                </GlowCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
