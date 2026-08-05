import type { ReactNode } from "react";

import { Reveal } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
};

/** Standard hero header for every inner page — keeps pages visually uniform. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: PageHeaderProps) {
  return (
    <Reveal>
      <div className={cn("relative py-14 text-center md:py-20", className)}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-48 max-w-2xl rounded-full bg-neon-purple/15 blur-[100px]"
        />
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-heading text-[11px] font-semibold tracking-[0.3em] text-neon-cyan uppercase">
          <span className="size-1.5 animate-pulse rounded-full bg-neon-cyan" />
          {eyebrow}
        </span>
        <h1 className="text-gradient-neon mt-5 font-heading text-3xl font-extrabold tracking-[0.08em] uppercase sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
        {children}
      </div>
    </Reveal>
  );
}
