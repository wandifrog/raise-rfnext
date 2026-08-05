import type { NewsCategory } from "@/lib/guild-data";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/**
 * Deterministic English date from an ISO "YYYY-MM-DD" string —
 * pure string math, identical on server and client.
 */
export function formatNewsDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const monthName = MONTH_NAMES[(month ?? 1) - 1] ?? "";
  return `${monthName} ${day}, ${year}`;
}

/** Neon badge treatment per news category. */
export const categoryBadgeStyles: Record<NewsCategory, string> = {
  War: "border-neon-magenta/40 bg-neon-magenta/10 text-neon-magenta",
  Raid: "border-neon-purple/40 bg-neon-purple/10 text-neon-purple",
  Update: "border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan",
  Recruitment: "border-emerald-400/40 bg-emerald-400/10 text-emerald-400",
};
