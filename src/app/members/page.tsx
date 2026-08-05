import { Activity, Swords, Users } from "lucide-react";
import type { Metadata } from "next";

import { GlowCard } from "@/components/shared/glow-card";
import {
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { PageHeader } from "@/components/shared/page-header";
import { MembersRoster } from "@/features/members/members-roster";
import { guildMembers, memberClasses } from "@/lib/guild-data";

export const metadata: Metadata = {
  title: "Guild Members",
  description:
    "The full Guild Raise roster in RF Online Next — check every member's class, Combat Power, role, and online status.",
};

const totalMembers = guildMembers.length;
const onlineCount = guildMembers.filter(
  (member) => member.lastOnlineMinutes === 0,
).length;
const classCount = memberClasses.length;

const summaryChips = [
  {
    id: "total",
    label: "Total Member",
    value: String(totalMembers),
    hint: "Active guild roster",
    icon: Users,
    accent: "cyan" as const,
  },
  {
    id: "online",
    label: "Online Now",
    value: String(onlineCount),
    hint: "Standing by on the battlefield",
    icon: Activity,
    accent: "purple" as const,
  },
  {
    id: "classes",
    label: "Classes",
    value: String(classCount),
    hint: memberClasses.join(" · "),
    icon: Swords,
    accent: "cyan" as const,
  },
];

export default function MembersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <PageHeader
        eyebrow="Roster"
        title="Guild Members"
        description="The complete RAISE army roster. Search by nickname, filter by class, and track every member's Combat Power and online status."
      />

      <Stagger className="grid gap-4 sm:grid-cols-3">
        {summaryChips.map((chip) => (
          <StaggerItem key={chip.id}>
            <GlowCard
              accent={chip.accent}
              className="flex items-center gap-4 p-5"
            >
              <span
                className={
                  chip.accent === "cyan"
                    ? "flex size-11 shrink-0 items-center justify-center rounded-lg bg-neon-cyan/10 text-neon-cyan"
                    : "flex size-11 shrink-0 items-center justify-center rounded-lg bg-neon-purple/10 text-neon-purple"
                }
              >
                <chip.icon aria-hidden className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-[11px] font-semibold tracking-[0.25em] text-muted-foreground uppercase">
                  {chip.label}
                </p>
                <p className="mt-1 font-heading text-2xl font-bold tracking-wider text-foreground uppercase tabular-nums">
                  {chip.value}
                </p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {chip.hint}
                </p>
              </div>
            </GlowCard>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal delay={0.15} className="mt-10">
        <MembersRoster />
      </Reveal>
    </div>
  );
}
