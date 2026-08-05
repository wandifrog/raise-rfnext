import type { LucideIcon } from "lucide-react";
import {
  Crosshair,
  Crown,
  Gem,
  Heart,
  Megaphone,
  Newspaper,
  ScrollText,
  Shield,
  Swords,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

export const site = {
  name: "RAISE",
  fullName: "Raise Guild",
  title: "RAISE GUILD — RF Online Next",
  tagline: "United. Stronger. Conquer Every Battlefield.",
  description:
    "The official member hub of Raise Guild in RF Online Next — event schedules, enhancement guides, guild news, and other essential intel.",
  discordUrl: "https://discord.gg/raiseguild",
  disclaimer:
    "RF Online Next Fan Website — not affiliated with the game publisher.",
} as const;

export type GuildStat = {
  id: string;
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  accent: "cyan" | "purple";
};

export const guildStats: GuildStat[] = [
  {
    id: "members",
    label: "Total Members",
    value: "45/50",
    hint: "5 slots open",
    icon: Users,
    accent: "cyan",
  },
  {
    id: "level",
    label: "Guild Level",
    value: "5",
    hint: "Climbing the server ranks",
    icon: Crown,
    accent: "purple",
  },
  {
    id: "cp",
    label: "CP Requirement",
    value: "140",
    hint: "Minimum to join",
    icon: Zap,
    accent: "cyan",
  },
  {
    id: "war",
    label: "Last Guild War",
    value: "VICTORY",
    hint: "vs Dominion — 47:31",
    icon: Trophy,
    accent: "purple",
  },
  {
    id: "contribution",
    label: "Weekly Contribution",
    value: "2.4M",
    hint: "+18% from last week",
    icon: Gem,
    accent: "cyan",
  },
];

export type EquipmentType = "weapon" | "armor" | "shield" | "accessory";

export const equipmentLabels: Record<EquipmentType, string> = {
  weapon: "Weapon",
  armor: "Armor",
  shield: "Shield",
  accessory: "Accessory",
};

export type EnhancementRow = {
  level: number;
  label: string;
  successRate: number;
};

/**
 * Official in-game rates: +1 through +5 are guaranteed, then the odds drop
 * per level down to 35% at +12. Identical for every equipment type.
 */
const baseEnhancementRates: EnhancementRow[] = [
  { level: 1, label: "+1", successRate: 100 },
  { level: 2, label: "+2", successRate: 100 },
  { level: 3, label: "+3", successRate: 100 },
  { level: 4, label: "+4", successRate: 100 },
  { level: 5, label: "+5", successRate: 100 },
  { level: 6, label: "+6", successRate: 85 },
  { level: 7, label: "+7", successRate: 70 },
  { level: 8, label: "+8", successRate: 55 },
  { level: 9, label: "+9", successRate: 50 },
  { level: 10, label: "+10", successRate: 45 },
  { level: 11, label: "+11", successRate: 40 },
  { level: 12, label: "+12", successRate: 35 },
];

export const enhancementRates: Record<EquipmentType, EnhancementRow[]> = {
  weapon: baseEnhancementRates,
  armor: baseEnhancementRates,
  shield: baseEnhancementRates,
  accessory: baseEnhancementRates,
};

export const enhancementWarning =
  "Enhancement is RNG-based. This data is provided as a guild reference only.";

export type GuildRule = {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const guildRules: GuildRule[] = [
  {
    id: 1,
    title: "Respect All Members",
    description:
      "Treat every member with respect, regardless of level, CP, or time in the guild. We are one family on the battlefield.",
    icon: Heart,
  },
  {
    id: 2,
    title: "Stay Active in Guild War",
    description:
      "Guild War is the guild's top priority. Every member is expected to show up and contribute whenever Guild War is scheduled.",
    icon: Swords,
  },
  {
    id: 3,
    title: "Guild Raid Is Mandatory",
    description:
      "Guild Raid every Sunday at 19:00 WIB is mandatory. Raid loot is distributed based on contribution and attendance.",
    icon: Crosshair,
  },
  {
    id: 4,
    title: "Guild Expedition Is Mandatory",
    description:
      "Guild Expedition every Sunday at 20:00 WIB is mandatory. Expedition results determine guild level progress and weekly buffs.",
    icon: Shield,
  },
  {
    id: 5,
    title: "No Toxicity",
    description:
      "No flaming, hate speech, or drama in guild chat or Discord. Repeated offenses will result in a kick.",
    icon: Megaphone,
  },
  {
    id: 6,
    title: "Never Leak Guild Strategy",
    description:
      "War strategies, formations, and guild tactics are confidential. Leaking them to other guilds is a serious offense.",
    icon: ScrollText,
  },
  {
    id: 7,
    title: "Use Discord During Major Events",
    description:
      "Discord voice chat is mandatory during Guild War, Raid, and Expedition for real-time coordination.",
    icon: Newspaper,
  },
];

export type NewsCategory = "War" | "Raid" | "Update" | "Recruitment";

export type NewsItem = {
  slug: string;
  title: string;
  category: NewsCategory;
  date: string;
  excerpt: string;
  highlights: string[];
};

export const newsItems: NewsItem[] = [
  {
    slug: "guild-war-result-week-31",
    title: "Guild War Result: RAISE vs Dominion — VICTORY!",
    category: "War",
    date: "2026-08-02",
    excerpt:
      "A decisive 47:31 victory over Dominion in Sette Desert. The chip breaker squad delivered an outstanding performance in the final minutes.",
    highlights: [
      "Final score 47:31 for RAISE",
      "MVP: ShadowReaver (12 kill streak)",
      "Bellato chip destroyed at minute 38",
    ],
  },
  {
    slug: "raid-schedule-august",
    title: "Raid Schedule: August Boss Rotation",
    category: "Raid",
    date: "2026-08-01",
    excerpt:
      "This month's Guild Raid targets a new boss rotation. Prepare gear at +6 minimum and stock up on potions before the raid begins.",
    highlights: [
      "Weeks 1-2: Calliana Queen",
      "Weeks 3-4: Grand Turtle Elder",
      "Loot distributed via contribution system",
    ],
  },
  {
    slug: "patch-update-3-2",
    title: "Patch Update 3.2: Enhancement Rate Rework",
    category: "Update",
    date: "2026-07-28",
    excerpt:
      "The latest patch changes success rates for +6 and above. The Enhancement Rate page has been updated to match patch 3.2 data.",
    highlights: [
      "+1 to +5 now guaranteed (100%)",
      "Rates +6 through +12 adjusted",
      "Double talic drop event until August 15",
    ],
  },
  {
    slug: "recruitment-open-august",
    title: "Recruitment Open: Looking for Warriors & Supports!",
    category: "Recruitment",
    date: "2026-07-25",
    excerpt:
      "Raise Guild is opening limited recruitment for the last 5 slots. Priority goes to Warrior and Support classes with a minimum CP of 140.",
    highlights: [
      "5 slots available (45/50 filled)",
      "Minimum CP 140",
      "Apply via Discord #recruitment",
    ],
  },
];

export type GalleryItem = {
  id: string;
  src: string;
  title: string;
  category: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/gallery/guild-war-sette.svg",
    title: "Guild War — Sette Desert",
    category: "Guild War",
  },
  {
    id: "g2",
    src: "/gallery/raid-calliana.svg",
    title: "Raid Boss — Calliana Queen",
    category: "Raid",
  },
  {
    id: "g3",
    src: "/gallery/expedition-elan.svg",
    title: "Expedition — Elan Plateau",
    category: "Expedition",
  },
  {
    id: "g4",
    src: "/gallery/chip-breaker.svg",
    title: "Chip Breaker Squad",
    category: "Guild War",
  },
  {
    id: "g5",
    src: "/gallery/hq-armory.svg",
    title: "Guild HQ — Armory",
    category: "Base",
  },
  {
    id: "g6",
    src: "/gallery/night-siege.svg",
    title: "Night Siege Formation",
    category: "Guild War",
  },
  {
    id: "g7",
    src: "/gallery/victory-screen.svg",
    title: "Victory Celebration",
    category: "Guild War",
  },
  {
    id: "g8",
    src: "/gallery/crag-mine.svg",
    title: "Crag Mine Control",
    category: "Expedition",
  },
  {
    id: "g9",
    src: "/gallery/full-squad.svg",
    title: "Full Squad Assembly",
    category: "Base",
  },
];

export type MemberRole =
  | "Guild Master"
  | "Vice Master"
  | "Officer"
  | "Elite"
  | "Member";

export type GuildMember = {
  nickname: string;
  class: string;
  combatPower: number;
  role: MemberRole;
  /** Minutes since last online. 0 = online now. */
  lastOnlineMinutes: number;
};

export const guildMembers: GuildMember[] = [
  {
    nickname: "ShadowReaver",
    class: "Warrior",
    combatPower: 398,
    role: "Guild Master",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "NovaStrike",
    class: "Ranger",
    combatPower: 371,
    role: "Vice Master",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "Zephyra",
    class: "Spiritualist",
    combatPower: 344,
    role: "Officer",
    lastOnlineMinutes: 25,
  },
  {
    nickname: "IronVanguard",
    class: "Warrior",
    combatPower: 332,
    role: "Officer",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "LunarEcho",
    class: "Specialist",
    combatPower: 315,
    role: "Officer",
    lastOnlineMinutes: 180,
  },
  {
    nickname: "CrimsonBolt",
    class: "Ranger",
    combatPower: 298,
    role: "Elite",
    lastOnlineMinutes: 45,
  },
  {
    nickname: "VoidWalker",
    class: "Spiritualist",
    combatPower: 287,
    role: "Elite",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "SteelAegis",
    class: "Warrior",
    combatPower: 274,
    role: "Elite",
    lastOnlineMinutes: 1440,
  },
  {
    nickname: "PlasmaFang",
    class: "Specialist",
    combatPower: 260,
    role: "Elite",
    lastOnlineMinutes: 320,
  },
  {
    nickname: "AuroraShot",
    class: "Ranger",
    combatPower: 243,
    role: "Member",
    lastOnlineMinutes: 60,
  },
  {
    nickname: "GhostPiercer",
    class: "Ranger",
    combatPower: 228,
    role: "Member",
    lastOnlineMinutes: 2880,
  },
  {
    nickname: "Mystweaver",
    class: "Spiritualist",
    combatPower: 214,
    role: "Member",
    lastOnlineMinutes: 15,
  },
  {
    nickname: "TitanCore",
    class: "Warrior",
    combatPower: 201,
    role: "Member",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "HexBlade",
    class: "Specialist",
    combatPower: 187,
    role: "Member",
    lastOnlineMinutes: 4320,
  },
  {
    nickname: "StarForge",
    class: "Specialist",
    combatPower: 172,
    role: "Member",
    lastOnlineMinutes: 720,
  },
  {
    nickname: "RiftHunter",
    class: "Ranger",
    combatPower: 158,
    role: "Member",
    lastOnlineMinutes: 95,
  },
];

export const memberClasses = [
  "Warrior",
  "Ranger",
  "Specialist",
  "Spiritualist",
] as const;

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "join",
    question: "How do I join the guild?",
    answer:
      "Join our Discord server and open the #recruitment channel. Fill in the application format (nickname, class, CP, stat screenshot), and an officer will process your application within 24 hours. Once accepted, you will be invited in-game.",
  },
  {
    id: "cp",
    question: "What is the minimum CP to join?",
    answer:
      "The minimum Combat Power to join Raise Guild is 140. Promising and active players below 140 can take the trial member path — a 2-week evaluation based on event attendance.",
  },
  {
    id: "raid",
    question: "When is Guild Raid?",
    answer:
      "Guild Raid is held every Sunday at 19:00 WIB. Attendance is mandatory for all members. Make sure you are standing by in the Discord voice channel 15 minutes before the raid starts.",
  },
  {
    id: "expedition",
    question: "When is Guild Expedition?",
    answer:
      "Guild Expedition is held every Sunday at 20:00 WIB, right after Guild Raid ends. Expedition determines guild level progress and weekly buffs, so attendance is also mandatory.",
  },
  {
    id: "party",
    question: "How do I request a party?",
    answer:
      "Use the #party-finder channel on Discord. Post the content you want to run (dungeon, hunting spot, quest), your play time, and the slots you need. Other members or officers will respond to fill your party.",
  },
];
