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
    value: "128",
    hint: "Active this week",
    icon: Users,
    accent: "cyan",
  },
  {
    id: "level",
    label: "Guild Level",
    value: "27",
    hint: "Top 3 on server",
    icon: Crown,
    accent: "purple",
  },
  {
    id: "cp",
    label: "CP Requirement",
    value: "350K",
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
  breakChance: number;
  materialCost: string;
};

export const enhancementRates: Record<EquipmentType, EnhancementRow[]> = {
  weapon: [
    {
      level: 1,
      label: "+1",
      successRate: 100,
      breakChance: 0,
      materialCost: "1x Talic",
    },
    {
      level: 2,
      label: "+2",
      successRate: 100,
      breakChance: 0,
      materialCost: "1x Talic",
    },
    {
      level: 3,
      label: "+3",
      successRate: 90,
      breakChance: 0,
      materialCost: "2x Talic",
    },
    {
      level: 4,
      label: "+4",
      successRate: 70,
      breakChance: 0,
      materialCost: "2x Talic",
    },
    {
      level: 5,
      label: "+5",
      successRate: 50,
      breakChance: 5,
      materialCost: "3x Talic",
    },
    {
      level: 6,
      label: "+6",
      successRate: 35,
      breakChance: 10,
      materialCost: "3x Talic",
    },
    {
      level: 7,
      label: "+7",
      successRate: 20,
      breakChance: 15,
      materialCost: "4x Talic",
    },
    {
      level: 8,
      label: "+8",
      successRate: 10,
      breakChance: 20,
      materialCost: "5x Talic",
    },
    {
      level: 9,
      label: "+9",
      successRate: 5,
      breakChance: 25,
      materialCost: "6x Talic",
    },
  ],
  armor: [
    {
      level: 1,
      label: "+1",
      successRate: 100,
      breakChance: 0,
      materialCost: "1x Talic",
    },
    {
      level: 2,
      label: "+2",
      successRate: 100,
      breakChance: 0,
      materialCost: "1x Talic",
    },
    {
      level: 3,
      label: "+3",
      successRate: 92,
      breakChance: 0,
      materialCost: "2x Talic",
    },
    {
      level: 4,
      label: "+4",
      successRate: 75,
      breakChance: 0,
      materialCost: "2x Talic",
    },
    {
      level: 5,
      label: "+5",
      successRate: 55,
      breakChance: 4,
      materialCost: "3x Talic",
    },
    {
      level: 6,
      label: "+6",
      successRate: 40,
      breakChance: 8,
      materialCost: "3x Talic",
    },
    {
      level: 7,
      label: "+7",
      successRate: 24,
      breakChance: 12,
      materialCost: "4x Talic",
    },
    {
      level: 8,
      label: "+8",
      successRate: 12,
      breakChance: 18,
      materialCost: "5x Talic",
    },
    {
      level: 9,
      label: "+9",
      successRate: 6,
      breakChance: 22,
      materialCost: "6x Talic",
    },
  ],
  shield: [
    {
      level: 1,
      label: "+1",
      successRate: 100,
      breakChance: 0,
      materialCost: "1x Talic",
    },
    {
      level: 2,
      label: "+2",
      successRate: 100,
      breakChance: 0,
      materialCost: "1x Talic",
    },
    {
      level: 3,
      label: "+3",
      successRate: 88,
      breakChance: 0,
      materialCost: "2x Talic",
    },
    {
      level: 4,
      label: "+4",
      successRate: 68,
      breakChance: 0,
      materialCost: "2x Talic",
    },
    {
      level: 5,
      label: "+5",
      successRate: 48,
      breakChance: 6,
      materialCost: "3x Talic",
    },
    {
      level: 6,
      label: "+6",
      successRate: 33,
      breakChance: 11,
      materialCost: "3x Talic",
    },
    {
      level: 7,
      label: "+7",
      successRate: 18,
      breakChance: 16,
      materialCost: "4x Talic",
    },
    {
      level: 8,
      label: "+8",
      successRate: 9,
      breakChance: 21,
      materialCost: "5x Talic",
    },
    {
      level: 9,
      label: "+9",
      successRate: 4,
      breakChance: 26,
      materialCost: "6x Talic",
    },
  ],
  accessory: [
    {
      level: 1,
      label: "+1",
      successRate: 100,
      breakChance: 0,
      materialCost: "1x Jewel",
    },
    {
      level: 2,
      label: "+2",
      successRate: 95,
      breakChance: 0,
      materialCost: "1x Jewel",
    },
    {
      level: 3,
      label: "+3",
      successRate: 82,
      breakChance: 0,
      materialCost: "2x Jewel",
    },
    {
      level: 4,
      label: "+4",
      successRate: 62,
      breakChance: 5,
      materialCost: "2x Jewel",
    },
    {
      level: 5,
      label: "+5",
      successRate: 42,
      breakChance: 10,
      materialCost: "3x Jewel",
    },
    {
      level: 6,
      label: "+6",
      successRate: 28,
      breakChance: 14,
      materialCost: "3x Jewel",
    },
    {
      level: 7,
      label: "+7",
      successRate: 15,
      breakChance: 18,
      materialCost: "4x Jewel",
    },
    {
      level: 8,
      label: "+8",
      successRate: 7,
      breakChance: 24,
      materialCost: "5x Jewel",
    },
    {
      level: 9,
      label: "+9",
      successRate: 3,
      breakChance: 30,
      materialCost: "6x Jewel",
    },
  ],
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
      "The latest patch changes success rates for +5 and above. The Enhancement Rate page has been updated to match patch 3.2 data.",
    highlights: [
      "Rates +5 through +9 adjusted",
      "New break chance for accessories",
      "Double talic drop event until August 15",
    ],
  },
  {
    slug: "recruitment-open-august",
    title: "Recruitment Open: Looking for Warriors & Supports!",
    category: "Recruitment",
    date: "2026-07-25",
    excerpt:
      "Raise Guild is opening limited recruitment for 15 slots. Priority goes to Warrior and Support classes with a minimum CP of 350K.",
    highlights: [
      "15 slots available",
      "Minimum CP 350K",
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
    combatPower: 1250000,
    role: "Guild Master",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "NovaStrike",
    class: "Ranger",
    combatPower: 1180000,
    role: "Vice Master",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "Zephyra",
    class: "Spiritualist",
    combatPower: 1090000,
    role: "Officer",
    lastOnlineMinutes: 25,
  },
  {
    nickname: "IronVanguard",
    class: "Warrior",
    combatPower: 1040000,
    role: "Officer",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "LunarEcho",
    class: "Specialist",
    combatPower: 980000,
    role: "Officer",
    lastOnlineMinutes: 180,
  },
  {
    nickname: "CrimsonBolt",
    class: "Ranger",
    combatPower: 920000,
    role: "Elite",
    lastOnlineMinutes: 45,
  },
  {
    nickname: "VoidWalker",
    class: "Spiritualist",
    combatPower: 895000,
    role: "Elite",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "SteelAegis",
    class: "Warrior",
    combatPower: 870000,
    role: "Elite",
    lastOnlineMinutes: 1440,
  },
  {
    nickname: "PlasmaFang",
    class: "Specialist",
    combatPower: 810000,
    role: "Elite",
    lastOnlineMinutes: 320,
  },
  {
    nickname: "AuroraShot",
    class: "Ranger",
    combatPower: 760000,
    role: "Member",
    lastOnlineMinutes: 60,
  },
  {
    nickname: "GhostPiercer",
    class: "Ranger",
    combatPower: 720000,
    role: "Member",
    lastOnlineMinutes: 2880,
  },
  {
    nickname: "Mystweaver",
    class: "Spiritualist",
    combatPower: 690000,
    role: "Member",
    lastOnlineMinutes: 15,
  },
  {
    nickname: "TitanCore",
    class: "Warrior",
    combatPower: 655000,
    role: "Member",
    lastOnlineMinutes: 0,
  },
  {
    nickname: "HexBlade",
    class: "Specialist",
    combatPower: 610000,
    role: "Member",
    lastOnlineMinutes: 4320,
  },
  {
    nickname: "StarForge",
    class: "Specialist",
    combatPower: 580000,
    role: "Member",
    lastOnlineMinutes: 720,
  },
  {
    nickname: "RiftHunter",
    class: "Ranger",
    combatPower: 540000,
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
      "The minimum Combat Power to join Raise Guild is 350K. Promising and active players below 350K can take the trial member path — a 2-week evaluation based on event attendance.",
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
