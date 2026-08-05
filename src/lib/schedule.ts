/**
 * Weekly guild event scheduling in WIB (UTC+7, no DST).
 *
 * All math is done in epoch milliseconds by shifting to a "WIB wall clock"
 * (UTC + 7h) so results are identical on server and client regardless of
 * the machine's local timezone.
 */

export type EventStatus = "upcoming" | "ongoing" | "finished";

export type WeeklyEvent = {
  id: string;
  title: string;
  description: string;
  /** Day of week in WIB, JS convention: 0 = Minggu (Sunday) … 6 = Sabtu. */
  day: number;
  /** Start hour in WIB (0-23). */
  hour: number;
  minute: number;
  durationMinutes: number;
  location: string;
  mandatory: boolean;
};

export const weeklyEvents: WeeklyEvent[] = [
  {
    id: "guild-raid",
    title: "Guild Raid",
    description:
      "Weekly boss raid with the entire guild. Loot is distributed by contribution. Attendance is mandatory.",
    day: 0,
    hour: 19,
    minute: 0,
    durationMinutes: 60,
    location: "Elan Plateau",
    mandatory: true,
  },
  {
    id: "guild-expedition",
    title: "Guild Expedition",
    description:
      "Weekly expedition that determines guild level progress and buffs. Starts right after Guild Raid.",
    day: 0,
    hour: 20,
    minute: 0,
    durationMinutes: 60,
    location: "Crag Mine",
    mandatory: true,
  },
  {
    id: "guild-war",
    title: "Guild War",
    description:
      "Inter-guild war for chip and territory control. Formations are announced via Discord.",
    day: 6,
    hour: 21,
    minute: 0,
    durationMinutes: 90,
    location: "Sette Desert",
    mandatory: true,
  },
  {
    id: "pvp-training",
    title: "PvP Training",
    description:
      "Internal duels and skirmish practice in preparation for Guild War. Open to all members.",
    day: 3,
    hour: 20,
    minute: 30,
    durationMinutes: 60,
    location: "Guild Arena",
    mandatory: false,
  },
];

const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;
const WEEK_MS = 7 * DAY_MS;
const WIB_OFFSET_MS = 7 * HOUR_MS;

export const WIB_DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

/**
 * Start (epoch ms) of this week's occurrence, where the WIB week runs
 * Monday 00:00 → Sunday 24:00.
 */
export function getThisWeekOccurrence(
  event: Pick<WeeklyEvent, "day" | "hour" | "minute" | "durationMinutes">,
  now: number,
): { start: number; end: number } {
  const wibNow = new Date(now + WIB_OFFSET_MS);
  const wibMidnight = Date.UTC(
    wibNow.getUTCFullYear(),
    wibNow.getUTCMonth(),
    wibNow.getUTCDate(),
  );
  // Position of today / of the event within a Monday-based week (Monday = 0 … Sunday = 6).
  const todayPos = (wibNow.getUTCDay() + 6) % 7;
  const eventPos = (event.day + 6) % 7;
  const weekStartWib = wibMidnight - todayPos * DAY_MS;
  const startWib =
    weekStartWib +
    eventPos * DAY_MS +
    event.hour * HOUR_MS +
    event.minute * MINUTE_MS;
  const start = startWib - WIB_OFFSET_MS;
  return { start, end: start + event.durationMinutes * MINUTE_MS };
}

/**
 * Upcoming before start, ongoing during, finished after — resets each week
 * because the occurrence is always taken from the current WIB week.
 */
export function getEventStatus(event: WeeklyEvent, now: number): EventStatus {
  const { start, end } = getThisWeekOccurrence(event, now);
  if (now < start) return "upcoming";
  if (now < end) return "ongoing";
  return "finished";
}

/** Start (epoch ms) of the next occurrence strictly in the future. */
export function getNextOccurrence(event: WeeklyEvent, now: number): number {
  const { start } = getThisWeekOccurrence(event, now);
  return start > now ? start : start + WEEK_MS;
}

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
};

export function getCountdownParts(target: number, now: number): CountdownParts {
  const totalMs = Math.max(0, target - now);
  return {
    days: Math.floor(totalMs / DAY_MS),
    hours: Math.floor((totalMs % DAY_MS) / HOUR_MS),
    minutes: Math.floor((totalMs % HOUR_MS) / MINUTE_MS),
    seconds: Math.floor((totalMs % MINUTE_MS) / 1000),
    totalMs,
  };
}

export function formatEventTime(event: WeeklyEvent): string {
  const hh = String(event.hour).padStart(2, "0");
  const mm = String(event.minute).padStart(2, "0");
  return `${hh}:${mm} WIB`;
}

export function formatEventDay(event: WeeklyEvent): string {
  return WIB_DAY_NAMES[event.day];
}

export const eventStatusLabels: Record<EventStatus, string> = {
  upcoming: "Upcoming",
  ongoing: "Ongoing",
  finished: "Finished",
};

/** "Online" / "45m ago" / "3h ago" / "2d ago" for the member list. */
export function formatLastOnline(minutes: number): string {
  if (minutes <= 0) return "Online";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  return `${Math.floor(minutes / 1440)}d ago`;
}
