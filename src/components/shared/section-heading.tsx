import { Reveal } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
};

/** Heading block for home-page sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div
        className={cn(
          "mb-10 md:mb-14",
          align === "center" ? "text-center" : "text-left",
          className,
        )}
      >
        <span className="font-heading text-xs font-semibold tracking-[0.35em] text-neon-cyan uppercase">
          {"// "}
          {eyebrow}
        </span>
        <h2 className="mt-3 font-heading text-2xl font-bold tracking-wider text-foreground uppercase sm:text-3xl md:text-4xl">
          {title}
        </h2>
        <div
          className={cn(
            "mt-4 h-px w-24 bg-linear-to-r from-neon-cyan to-neon-purple",
            align === "center" && "mx-auto",
          )}
        />
        {description && (
          <p
            className={cn(
              "mt-4 max-w-2xl text-muted-foreground md:text-lg",
              align === "center" && "mx-auto",
            )}
          >
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
