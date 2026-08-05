"use client";

import { Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";

import { GlowCard } from "@/components/shared/glow-card";
import { Reveal } from "@/components/shared/motion-primitives";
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
  type EnhancementRow,
  type EquipmentType,
  enhancementRates,
  equipmentLabels,
} from "@/lib/guild-data";
import { cn } from "@/lib/utils";

import { SuccessRateBar } from "./success-rate-bar";

type EquipmentFilter = EquipmentType | "all";

type DisplayRow = EnhancementRow & { equipment: EquipmentType };

const equipmentTypes = Object.keys(equipmentLabels) as EquipmentType[];

const filterOptions: { value: EquipmentFilter; label: string }[] = [
  { value: "all", label: "All" },
  ...equipmentTypes.map((type) => ({
    value: type,
    label: equipmentLabels[type],
  })),
];

/** Cyan/purple alternation per equipment type, per accent discipline. */
const equipmentBadgeClasses: Record<EquipmentType, string> = {
  weapon: "border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan",
  armor: "border-neon-purple/40 bg-neon-purple/10 text-neon-purple",
  shield: "border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan",
  accessory: "border-neon-purple/40 bg-neon-purple/10 text-neon-purple",
};

const headClass =
  "font-heading text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase";

export function EnhancementExplorer() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<EquipmentFilter>("all");

  const baseRows = useMemo<DisplayRow[]>(() => {
    const types = filter === "all" ? equipmentTypes : [filter];
    return types.flatMap((type) =>
      enhancementRates[type].map((row) => ({ ...row, equipment: type })),
    );
  }, [filter]);

  const normalizedQuery = query.trim().toLowerCase();
  const rows = baseRows.filter(
    (row) =>
      normalizedQuery === "" ||
      row.label.toLowerCase().includes(normalizedQuery) ||
      equipmentLabels[row.equipment].toLowerCase().includes(normalizedQuery) ||
      row.materialCost.toLowerCase().includes(normalizedQuery),
  );

  const showEquipmentColumn = filter === "all";

  return (
    <Reveal>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search enhance level, e.g. +7"
              aria-label="Search enhancement level"
              className="glass h-10 rounded-full border-neon-cyan/25 pl-10 focus-visible:border-neon-cyan/60 focus-visible:ring-neon-cyan/30"
            />
          </div>

          <fieldset className="glass flex w-fit min-w-0 max-w-full flex-wrap items-center gap-1 rounded-full border-0 p-1">
            <legend className="sr-only">Filter by equipment type</legend>
            {filterOptions.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 font-heading text-[11px] font-semibold tracking-[0.18em] uppercase transition-all outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan/70",
                    active
                      ? "bg-neon-cyan/15 text-neon-cyan shadow-[0_0_14px_-2px_var(--neon-cyan)]"
                      : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </fieldset>
        </div>

        <p
          aria-live="polite"
          className="text-xs tracking-wide text-muted-foreground"
        >
          Showing{" "}
          <span className="font-semibold text-neon-cyan tabular-nums">
            {rows.length}
          </span>{" "}
          of {baseRows.length} enhancement entries
        </p>

        <GlowCard accent="cyan" corners hover={false} className="p-2 sm:p-4">
          {rows.length > 0 ? (
            <Table className="min-w-150">
              <TableHeader>
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className={headClass}>Enhancement</TableHead>
                  {showEquipmentColumn && (
                    <TableHead className={headClass}>Equipment</TableHead>
                  )}
                  <TableHead className={headClass}>Success Rate</TableHead>
                  <TableHead className={headClass}>Break Chance</TableHead>
                  <TableHead className={headClass}>Material Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={`${row.equipment}-${row.level}`}
                    className="border-border/40 hover:bg-neon-cyan/5"
                  >
                    <TableCell className="py-3">
                      <span className="font-heading text-sm font-bold tracking-wider text-foreground">
                        {row.label}
                      </span>
                    </TableCell>
                    {showEquipmentColumn && (
                      <TableCell className="py-3">
                        <Badge
                          variant="outline"
                          className={equipmentBadgeClasses[row.equipment]}
                        >
                          {equipmentLabels[row.equipment]}
                        </Badge>
                      </TableCell>
                    )}
                    <TableCell className="py-3">
                      <SuccessRateBar rate={row.successRate} />
                    </TableCell>
                    <TableCell className="py-3">
                      {row.breakChance > 0 ? (
                        <span className="font-semibold text-destructive tabular-nums">
                          {row.breakChance}%
                        </span>
                      ) : (
                        <span className="text-muted-foreground tabular-nums">
                          0%
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="py-3 text-muted-foreground">
                      {row.materialCost}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">
              <div className="glass neon-border-purple flex size-14 items-center justify-center rounded-full">
                <SearchX aria-hidden className="size-6 text-neon-purple" />
              </div>
              <p className="font-heading text-sm font-bold tracking-[0.2em] text-foreground uppercase">
                No Data Found
              </p>
              <p className="max-w-sm text-sm text-muted-foreground">
                No enhancement data matches your search{" "}
                <span className="font-medium text-foreground">
                  &ldquo;{query}&rdquo;
                </span>
                . Try another keyword, e.g. &ldquo;+7&rdquo; or
                &ldquo;Talic&rdquo;.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                }}
                className="mt-1 rounded-full border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/10 hover:text-neon-cyan"
              >
                Reset Filter
              </Button>
            </div>
          )}
        </GlowCard>
      </div>
    </Reveal>
  );
}
