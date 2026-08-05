import { MessagesSquare } from "lucide-react";

import { GlowCard } from "@/components/shared/glow-card";
import { Reveal } from "@/components/shared/motion-primitives";
import { Button } from "@/components/ui/button";
import { guildStats, site } from "@/lib/guild-data";

/** Closing recruitment pitch with the Discord CTA. */
export function FinalCtaSection() {
  const cpStat = guildStats.find((stat) => stat.id === "cp");
  const cpRequirement = cpStat
    ? `Minimum CP ${cpStat.value}`
    : "CP that meets the requirement";

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <GlowCard
            accent="cyan"
            corners
            hover={false}
            className="relative overflow-hidden p-8 text-center md:p-14"
          >
            <div
              aria-hidden
              className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_20%,transparent_80%)]"
            />
            <div
              aria-hidden
              className="absolute -top-20 -left-20 size-56 rounded-full bg-neon-cyan/15 blur-[100px]"
            />
            <div
              aria-hidden
              className="absolute -right-20 -bottom-20 size-56 rounded-full bg-neon-purple/15 blur-[100px]"
            />

            <div className="relative">
              <span className="font-heading text-xs font-semibold tracking-[0.35em] text-neon-cyan uppercase">
                {"// Recruitment Open"}
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold tracking-wider uppercase sm:text-3xl md:text-4xl">
                <span className="text-gradient-neon">
                  Ready to Fight Alongside {site.name}?
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-muted-foreground md:text-lg">
                We're recruiting the best warriors to strengthen our ranks.{" "}
                {cpRequirement}, active in Guild War and weekly raids, and ready
                to coordinate via voice channel. Slots are limited — apply now
                on Discord!
              </p>
              <div className="mt-8 flex justify-center">
                <Button
                  size="lg"
                  className="h-11 bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple px-6 font-heading text-base font-bold tracking-wider text-background uppercase glow-cyan transition-all hover:opacity-90 hover:brightness-110"
                  render={
                    // biome-ignore lint/a11y/useAnchorContent: content comes from Button children
                    <a
                      href={site.discordUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <MessagesSquare aria-hidden />
                  Join Discord
                </Button>
              </div>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
