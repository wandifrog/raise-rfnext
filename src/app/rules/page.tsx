import { ArrowRight, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { GlowCard } from "@/components/shared/glow-card";
import {
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { type GuildRule, guildRules, site } from "@/lib/guild-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Guild Rules",
  description:
    "The seven official rules of Guild RAISE in RF Online Next — the code of conduct that keeps the guild solid on every battlefield.",
};

type RuleAccent = "cyan" | "purple";

function RuleCard({ rule, accent }: { rule: GuildRule; accent: RuleAccent }) {
  const Icon = rule.icon;
  const number = String(rule.id).padStart(2, "0");

  return (
    <GlowCard accent={accent} className="h-full p-6 sm:p-7">
      <article className="flex items-start gap-5 sm:gap-7">
        <div className="flex shrink-0 flex-col items-center gap-1.5">
          <span className="font-heading text-[10px] font-semibold tracking-[0.3em] text-muted-foreground uppercase">
            Rule
          </span>
          <span
            className={cn(
              "font-heading text-4xl leading-none font-extrabold tabular-nums sm:text-5xl",
              "bg-gradient-to-b bg-clip-text text-transparent",
              accent === "cyan"
                ? "from-neon-cyan to-neon-blue text-glow-cyan"
                : "from-neon-purple to-neon-magenta text-glow-purple",
            )}
          >
            {number}
          </span>
          <span
            aria-hidden
            className={cn(
              "mt-1 hidden h-8 w-px bg-gradient-to-b to-transparent sm:block",
              accent === "cyan" ? "from-neon-cyan/60" : "from-neon-purple/60",
            )}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-lg border sm:size-11",
                accent === "cyan"
                  ? "border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan"
                  : "border-neon-purple/40 bg-neon-purple/10 text-neon-purple",
              )}
            >
              <Icon aria-hidden className="size-5" />
            </span>
            <h2 className="font-heading text-sm font-bold tracking-wider text-foreground uppercase sm:text-lg">
              {rule.title}
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {rule.description}
          </p>
        </div>
      </article>
    </GlowCard>
  );
}

const enforcementLevels = [
  {
    id: "minor",
    label: "Minor Violation",
    consequence: "Warning",
    tone: "amber",
  },
  {
    id: "accumulated",
    label: "3x Warning",
    consequence: "Kick",
    tone: "red",
  },
  {
    id: "severe",
    label: "Severe Violation (Rule 6)",
    consequence: "Permanent Kick",
    tone: "red",
  },
] as const;

function EnforcementPanel() {
  return (
    <GlowCard
      accent="none"
      corners
      hover={false}
      className="ring-1 ring-amber-500/40 shadow-[0_0_24px_rgba(245,158,11,0.12)] p-6 sm:p-8"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-400">
          <ShieldAlert aria-hidden className="size-6" />
        </span>

        <div className="min-w-0 flex-1">
          <span className="font-heading text-[11px] font-semibold tracking-[0.3em] text-amber-400 uppercase">
            {"// Official Notice"}
          </span>
          <h2 className="mt-2 font-heading text-lg font-bold tracking-wider text-foreground uppercase sm:text-xl">
            Enforcement Protocol
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Minor violation = warning. 3x warning = kick. Severe violation (Rule
            6) = permanent kick.
          </p>

          <ul className="mt-5 divide-y divide-border/60 border-t border-border/60">
            {enforcementLevels.map((level) => (
              <li
                key={level.id}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3"
              >
                <span className="font-heading text-xs font-semibold tracking-wider text-foreground uppercase sm:text-sm">
                  {level.label}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center rounded-md border px-2.5 py-1 font-heading text-[10px] font-bold tracking-[0.2em] uppercase sm:text-xs",
                    level.tone === "amber"
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                      : "border-destructive/40 bg-destructive/10 text-destructive",
                  )}
                >
                  {level.consequence}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </GlowCard>
  );
}

function JoinCta() {
  return (
    <GlowCard
      accent="none"
      corners
      hover={false}
      className="relative overflow-hidden px-6 py-12 text-center sm:py-14"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/4 h-48 w-48 rounded-full bg-neon-cyan/15 blur-[90px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-1/4 h-48 w-48 rounded-full bg-neon-purple/15 blur-[90px]"
      />

      <h2 className="font-heading text-2xl font-bold tracking-wider text-foreground uppercase sm:text-3xl">
        Ready to Commit?
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-muted-foreground md:text-lg">
        Join the Discord and start your journey with {site.name}.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button
          size="lg"
          className="glow-cyan h-11 bg-gradient-to-r from-neon-blue to-neon-purple px-6 text-base font-semibold tracking-wider text-white uppercase hover:opacity-90"
          render={
            // biome-ignore lint/a11y/useAnchorContent: content comes from Button children
            <a
              href={site.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          Join Discord
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-11 px-6 text-base font-semibold tracking-wider uppercase"
          render={<Link href="/faq" />}
        >
          View FAQ
          <ArrowRight aria-hidden className="size-4" />
        </Button>
      </div>
    </GlowCard>
  );
}

export default function RulesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <PageHeader
        eyebrow="Code of Conduct"
        title="Guild Rules"
        description="Seven rules that keep RAISE solid on every battlefield."
      />

      <section aria-label="Guild rules list" className="mx-auto max-w-4xl">
        <Stagger className="flex flex-col gap-4 sm:gap-5">
          {guildRules.map((rule, index) => (
            <StaggerItem key={rule.id}>
              <RuleCard
                rule={rule}
                accent={index % 2 === 0 ? "cyan" : "purple"}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section
        aria-label="Enforcement protocol"
        className="mx-auto mt-12 max-w-4xl md:mt-16"
      >
        <Reveal>
          <EnforcementPanel />
        </Reveal>
      </section>

      <section
        aria-label="Join call to action"
        className="mx-auto mt-12 max-w-4xl md:mt-16"
      >
        <Reveal delay={0.1}>
          <JoinCta />
        </Reveal>
      </section>
    </div>
  );
}
