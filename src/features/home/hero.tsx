"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { MessagesSquare, ScrollText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/guild-data";

const EASE: [number, number, number, number] = [0.21, 0.72, 0.25, 1];

/**
 * Full-viewport hero with layered parallax decorations (grid, glow orbs,
 * floating shapes moving at different scroll speeds) and animated CTAs.
 */
export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Each decoration layer scrolls at a different speed for depth.
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const orbsY = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const shapesY = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92svh] items-center justify-center overflow-hidden"
      aria-label="RAISE guild hero"
    >
      {/* Parallax layer 1 — sci-fi grid (slowest) */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: gridY }}
        className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_42%,black_30%,transparent_78%)]"
      />

      {/* Parallax layer 2 — glow orbs */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: orbsY }}
        className="absolute inset-0"
      >
        <div className="absolute top-[10%] left-[6%] size-72 rounded-full bg-neon-cyan/15 blur-[110px]" />
        <div className="absolute right-[4%] bottom-[12%] size-80 rounded-full bg-neon-purple/15 blur-[120px]" />
        <div className="absolute top-[55%] left-[45%] size-56 rounded-full bg-neon-blue/10 blur-[100px]" />
      </motion.div>

      {/* Parallax layer 3 — floating rings & hex shapes (fastest) */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: shapesY }}
        className="absolute inset-0"
      >
        <div className="absolute top-[16%] right-[10%] size-28 animate-spin-slow rounded-full border border-neon-cyan/25 sm:size-36" />
        <div className="absolute top-[20%] right-[13%] size-2.5 animate-float rounded-full bg-neon-cyan/70 glow-cyan" />
        <div className="absolute bottom-[24%] left-[8%] size-20 animate-float bg-neon-purple/10 [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)] sm:size-24" />
        <div className="absolute top-[28%] left-[12%] size-12 rotate-45 animate-float border border-neon-purple/25 [animation-delay:1.5s]" />
        <div className="absolute right-[20%] bottom-[18%] size-14 animate-float bg-neon-cyan/10 [animation-delay:0.8s] [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]" />
        <div className="absolute bottom-[30%] left-[22%] size-2 animate-float rounded-full bg-neon-purple/70 glow-purple [animation-delay:2s]" />
      </motion.div>

      {/* Hero content */}
      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6"
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Image
            src="/logo.svg"
            alt="RAISE guild logo"
            width={150}
            height={150}
            priority
            className="animate-float drop-shadow-[0_0_32px_color-mix(in_oklch,var(--neon-cyan)_55%,transparent)]"
          />
        </motion.div>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          className="mt-8 font-heading text-xs font-semibold tracking-[0.4em] text-neon-cyan uppercase sm:text-sm"
        >
          {"// RF Online Next"}
        </motion.p>

        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
          className="mt-4 font-heading text-5xl font-black tracking-wider uppercase sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="text-gradient-neon drop-shadow-[0_0_28px_color-mix(in_oklch,var(--neon-blue)_45%,transparent)]">
            {site.fullName}
          </span>
        </motion.h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
          className="mt-6 max-w-2xl text-lg font-medium tracking-wide text-muted-foreground sm:text-xl md:text-2xl"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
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
          <Button
            size="lg"
            variant="outline"
            className="h-11 border-neon-cyan/50 bg-transparent px-6 font-heading text-base font-bold tracking-wider text-neon-cyan uppercase hover:bg-neon-cyan/10 hover:text-neon-cyan dark:border-neon-cyan/50 dark:bg-transparent dark:hover:bg-neon-cyan/10"
            render={<Link href="/rules" />}
          >
            <ScrollText aria-hidden />
            Guild Rules
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll-down indicator */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <a
            href="#guild-stats"
            aria-label="Scroll to guild stats section"
            className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-neon-cyan"
          >
            <span className="font-heading text-[10px] font-semibold tracking-[0.35em] uppercase">
              Scroll
            </span>
            <span className="flex h-9 w-6 items-start justify-center rounded-full border border-neon-cyan/40 p-1.5">
              <motion.span
                aria-hidden
                className="size-1.5 rounded-full bg-neon-cyan"
                animate={
                  reduced ? undefined : { y: [0, 12, 0], opacity: [1, 0.25, 1] }
                }
                transition={{
                  duration: 1.8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
