"use client";

import { ArrowDown, ArrowUp, ArrowUpDown, Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";

import { GlowCard } from "@/components/shared/glow-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  type GuildMember,
  guildMembers,
  type MemberRole,
  memberClasses,
} from "@/lib/guild-data";
import { formatLastOnline } from "@/lib/schedule";
import { cn } from "@/lib/utils";

type SortKey = "nickname" | "class" | "combatPower" | "role" | "lastOnline";
type SortDirection = "asc" | "desc";

type SortState = {
  key: SortKey;
  direction: SortDirection;
};

type ColumnDef = {
  key: SortKey;
  label: string;
  defaultDirection: SortDirection;
  alignRight?: boolean;
};

const columns: ColumnDef[] = [
  { key: "nickname", label: "Nickname", defaultDirection: "asc" },
  { key: "class", label: "Class", defaultDirection: "asc" },
  {
    key: "combatPower",
    label: "Combat Power",
    defaultDirection: "desc",
    alignRight: true,
  },
  { key: "role", label: "Role", defaultDirection: "asc" },
  { key: "lastOnline", label: "Last Online", defaultDirection: "asc" },
];

/** Lower rank = higher position in the guild hierarchy. */
const roleRank: Record<MemberRole, number> = {
  "Guild Master": 0,
  "Vice Master": 1,
  Officer: 2,
  Elite: 3,
  Member: 4,
};

const roleBadgeClass: Record<MemberRole, string> = {
  "Guild Master":
    "border-amber-400/50 bg-amber-400/10 text-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.3)]",
  "Vice Master": "border-neon-purple/50 bg-neon-purple/10 text-neon-purple",
  Officer: "border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan",
  Elite: "border-neon-blue/50 bg-neon-blue/10 text-neon-blue",
  Member: "border-border bg-muted/40 text-muted-foreground",
};

/** 1250000 -> "1.25M", 980000 -> "980K", 398 -> "398". */
function formatCombatPower(cp: number): string {
  if (cp >= 1_000_000) {
    const millions = (cp / 1_000_000).toFixed(2).replace(/\.?0+$/, "");
    return `${millions}M`;
  }
  if (cp >= 10_000) {
    return `${Math.round(cp / 1_000)}K`;
  }
  return String(cp);
}

function compareMembers(a: GuildMember, b: GuildMember, key: SortKey): number {
  switch (key) {
    case "nickname":
      return a.nickname.localeCompare(b.nickname);
    case "class":
      return a.class.localeCompare(b.class);
    case "combatPower":
      return a.combatPower - b.combatPower;
    case "role":
      return roleRank[a.role] - roleRank[b.role];
    case "lastOnline":
      return a.lastOnlineMinutes - b.lastOnlineMinutes;
  }
}

function SortIcon({
  active,
  direction,
}: {
  active: boolean;
  direction: SortDirection;
}) {
  if (!active) {
    return <ArrowUpDown aria-hidden className="size-3.5 opacity-50" />;
  }
  return direction === "asc" ? (
    <ArrowUp aria-hidden className="size-3.5" />
  ) : (
    <ArrowDown aria-hidden className="size-3.5" />
  );
}

export function MembersRoster() {
  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState<string | null>(null);
  const [sort, setSort] = useState<SortState>({
    key: "combatPower",
    direction: "desc",
  });

  const members = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = guildMembers.filter((member) => {
      const matchesQuery =
        q.length === 0 ||
        member.nickname.toLowerCase().includes(q) ||
        member.class.toLowerCase().includes(q);
      const matchesClass = classFilter === null || member.class === classFilter;
      return matchesQuery && matchesClass;
    });
    return [...filtered].sort((a, b) => {
      const result = compareMembers(a, b, sort.key);
      return sort.direction === "asc" ? result : -result;
    });
  }, [query, classFilter, sort]);

  const handleSort = (column: ColumnDef) => {
    setSort((prev) =>
      prev.key === column.key
        ? {
            key: column.key,
            direction: prev.direction === "asc" ? "desc" : "asc",
          }
        : { key: column.key, direction: column.defaultDirection },
    );
  };

  const resetFilters = () => {
    setQuery("");
    setClassFilter(null);
  };

  return (
    <GlowCard accent="cyan" corners hover={false} className="p-4 sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search nickname or class…"
              aria-label="Search members by nickname or class"
              className="h-9 pl-8"
            />
          </div>
          <fieldset
            className="flex flex-wrap items-center gap-2"
            aria-label="Filter class"
          >
            <button
              type="button"
              onClick={() => setClassFilter(null)}
              aria-pressed={classFilter === null}
              className={cn(
                "rounded-full border px-3 py-1 font-heading text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors",
                classFilter === null
                  ? "border-neon-cyan/60 bg-neon-cyan/10 text-neon-cyan"
                  : "border-border text-muted-foreground hover:border-neon-cyan/40 hover:text-foreground",
              )}
            >
              All
            </button>
            {memberClasses.map((memberClass) => (
              <button
                key={memberClass}
                type="button"
                onClick={() =>
                  setClassFilter((prev) =>
                    prev === memberClass ? null : memberClass,
                  )
                }
                aria-pressed={classFilter === memberClass}
                className={cn(
                  "rounded-full border px-3 py-1 font-heading text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors",
                  classFilter === memberClass
                    ? "border-neon-purple/60 bg-neon-purple/10 text-neon-purple"
                    : "border-border text-muted-foreground hover:border-neon-purple/40 hover:text-foreground",
                )}
              >
                {memberClass}
              </button>
            ))}
          </fieldset>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="border-neon-cyan/20 hover:bg-transparent">
              {columns.map((column) => {
                const isActive = sort.key === column.key;
                return (
                  <TableHead
                    key={column.key}
                    aria-sort={
                      isActive
                        ? sort.direction === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                    className={cn(column.alignRight && "text-right")}
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(column)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-sm font-heading text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors hover:text-neon-cyan focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none",
                        isActive ? "text-neon-cyan" : "text-muted-foreground",
                      )}
                    >
                      {column.label}
                      <SortIcon active={isActive} direction={sort.direction} />
                    </button>
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columns.length}
                  className="py-14 text-center whitespace-normal"
                >
                  <div className="flex flex-col items-center gap-3">
                    <SearchX
                      aria-hidden
                      className="size-8 text-muted-foreground"
                    />
                    <p className="font-heading text-sm font-semibold tracking-wider text-foreground uppercase">
                      No Results Found
                    </p>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      No members match your search. Try a different keyword or
                      class filter.
                    </p>
                    <Button variant="outline" size="sm" onClick={resetFilters}>
                      Reset Filters
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              members.map((member) => (
                <TableRow
                  key={member.nickname}
                  className="border-border/60 transition-colors hover:bg-neon-cyan/10"
                >
                  <TableCell className="font-heading text-sm font-semibold tracking-wide text-foreground">
                    {member.nickname}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {member.class}
                  </TableCell>
                  <TableCell className="text-right font-heading text-sm font-semibold tracking-wide text-foreground tabular-nums">
                    {formatCombatPower(member.combatPower)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={roleBadgeClass[member.role]}
                    >
                      {member.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {member.lastOnlineMinutes === 0 ? (
                      <span className="inline-flex items-center gap-2 text-emerald-400">
                        <span
                          aria-hidden
                          className="size-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                        />
                        Online
                      </span>
                    ) : (
                      <span className="text-muted-foreground">
                        {formatLastOnline(member.lastOnlineMinutes)}
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <p className="text-xs text-muted-foreground" aria-live="polite">
          Showing {members.length} of {guildMembers.length} members
        </p>
      </div>
    </GlowCard>
  );
}
