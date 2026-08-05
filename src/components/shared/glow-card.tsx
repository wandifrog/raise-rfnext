import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type GlowCardProps = {
  children: ReactNode;
  className?: string;
  accent?: "cyan" | "purple" | "none";
  /** Adds sci-fi corner brackets. */
  corners?: boolean;
  hover?: boolean;
};

/**
 * Glassmorphism panel with neon accent — the default surface for all guild
 * content. Use instead of raw Card/div for themed containers.
 */
export function GlowCard({
  children,
  className,
  accent = "cyan",
  corners = false,
  hover = true,
}: GlowCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl glass p-6",
        hover && "hover-glow",
        accent === "cyan" && "neon-border-cyan",
        accent === "purple" && "neon-border-purple",
        className,
      )}
    >
      {corners && (
        <>
          <span
            aria-hidden
            className="absolute -top-px -left-px h-4 w-4 rounded-tl-xl border-t-2 border-l-2 border-neon-cyan"
          />
          <span
            aria-hidden
            className="absolute -top-px -right-px h-4 w-4 rounded-tr-xl border-t-2 border-r-2 border-neon-purple"
          />
          <span
            aria-hidden
            className="absolute -bottom-px -left-px h-4 w-4 rounded-bl-xl border-b-2 border-l-2 border-neon-purple"
          />
          <span
            aria-hidden
            className="absolute -right-px -bottom-px h-4 w-4 rounded-br-xl border-r-2 border-b-2 border-neon-cyan"
          />
        </>
      )}
      {children}
    </div>
  );
}
