import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  CalendarClock,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";

import { GlowCard } from "@/components/shared/glow-card";
import {
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { EnhancementExplorer } from "@/features/enhancement/enhancement-explorer";
import { enhancementWarning } from "@/lib/guild-data";

export const metadata: Metadata = {
  title: "Enhancement Rate",
  description:
    "RF Online Next enhancement reference table for Guild RAISE members — success rates, break chances, and material costs from +1 to +9 for weapons, armor, shields, and accessories.",
};

type EnhancementTip = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "cyan" | "purple";
};

const enhancementTips: EnhancementTip[] = [
  {
    id: "safe-zone",
    title: "Safe Zone +1 to +4",
    description:
      "Levels +1 through +4 have high success rates and a 0% break chance. Push all your gear to +4 first before gambling on higher levels.",
    icon: ShieldCheck,
    accent: "cyan",
  },
  {
    id: "event-talic",
    title: "Leverage Double Talic Events",
    description:
      "Only push +5 and above while a double Talic drop event is active. Twice the materials means more attempts without draining your inventory.",
    icon: CalendarClock,
    accent: "purple",
  },
  {
    id: "backup-gear",
    title: "Prep Backup Gear",
    description:
      "Break chance kicks in at +5 and above. Always have backup gear and a material stockpile ready before enhancing — never gamble while tilted.",
    icon: Layers,
    accent: "cyan",
  },
];

export default function EnhancementPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <PageHeader
        eyebrow="Guild Intel"
        title="Enhancement Rate"
        description="Success rate, break chance, and material cost data for enhancements +1 through +9 — mandatory reading before pushing your gear to the next level."
      />

      <div className="space-y-12 md:space-y-16">
        <Reveal>
          <section
            aria-label="Enhancement warning"
            className="glass relative overflow-hidden rounded-xl border border-destructive/60 p-5 shadow-[0_0_28px_-6px_var(--destructive),inset_0_0_20px_-12px_var(--destructive)] sm:p-6"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-destructive/15 via-transparent to-destructive/10"
            />
            <div className="relative flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-destructive/50 bg-destructive/15 text-destructive">
                <AlertTriangle aria-hidden className="size-5 animate-pulse" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold tracking-[0.25em] text-destructive uppercase">
                  Warning — RNG Zone
                </p>
                <p className="mt-1 text-base text-foreground/90">
                  {enhancementWarning}
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        <section aria-label="Enhancement rate table">
          <SectionHeading
            eyebrow="Data Center"
            title="Success Rate Table"
            description="Filter by equipment type or search for a specific enhance level."
            align="left"
            className="mb-6 md:mb-8"
          />
          <EnhancementExplorer />
        </section>

        <section aria-label="Enhancement tips">
          <SectionHeading
            eyebrow="Pro Tips"
            title="Enhance Smarter"
            description="Quick strategies from the officers to level up your gear without the drama."
            align="left"
            className="mb-6 md:mb-8"
          />
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {enhancementTips.map((tip) => (
              <StaggerItem key={tip.id} className="h-full">
                <GlowCard accent={tip.accent} className="h-full">
                  <span
                    className={
                      tip.accent === "cyan"
                        ? "neon-border-cyan flex size-10 items-center justify-center rounded-lg bg-neon-cyan/10 text-neon-cyan"
                        : "neon-border-purple flex size-10 items-center justify-center rounded-lg bg-neon-purple/10 text-neon-purple"
                    }
                  >
                    <tip.icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-sm font-bold tracking-wider text-foreground uppercase">
                    {tip.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {tip.description}
                  </p>
                </GlowCard>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      </div>
    </div>
  );
}
