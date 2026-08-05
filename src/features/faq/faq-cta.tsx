import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";

import { GlowCard } from "@/components/shared/glow-card";
import { Reveal } from "@/components/shared/motion-primitives";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/guild-data";

/** Closing CTA — routes unanswered questions to Discord or the Rules page. */
export function FaqCta() {
  return (
    <Reveal delay={0.15}>
      <GlowCard
        accent="purple"
        corners
        hover={false}
        className="mt-12 p-8 text-center sm:p-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-purple/10"
        />
        <div className="relative">
          <h2 className="font-heading text-xl font-bold tracking-wider uppercase sm:text-2xl">
            Still Got <span className="text-gradient-neon">Questions?</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Our officers are on standby in Discord to help you out — drop your
            question in the #help channel. For the full rulebook and member
            duties, check the Guild Rules page.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              className="h-11 px-6 text-base"
              render={
                // biome-ignore lint/a11y/useAnchorContent: content comes from Button children
                <a
                  href={site.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <MessageCircle aria-hidden />
              Join Discord
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 px-6 text-base"
              render={<Link href="/rules" />}
            >
              Guild Rules
              <ArrowRight aria-hidden />
            </Button>
          </div>
        </div>
      </GlowCard>
    </Reveal>
  );
}
