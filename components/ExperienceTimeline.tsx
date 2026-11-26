"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/config/content";
import { cn } from "@/lib/utils";
import { displayRange, groupByOrg, isCurrent, rangeMonths } from "@/lib/experience";
import { entrySlug } from "@/lib/slugs";
import OrgLogo from "@/components/OrgLogo";

type Kind = "work" | "lead";

type Entry = {
  slug: string; // the role a click opens below
  org: string;
  logo: string;
  label: string; // the role, or "6 roles" for a leadership org
  dates: string; // first start to last end
  kind: Kind;
  start: number;
  end: number;
  current: boolean;
};

const splitDates = (d: string) => d.split(/\s+[–—-]\s+/);

/** Work: one entry per role. Leadership: one entry per org, spanning all its roles. */
function buildEntries(now: Date): Entry[] {
  const entries: Entry[] = [];

  for (const e of content.experience) {
    const m = rangeMonths(e.dates, now);
    if (!m) continue;
    entries.push({ slug: entrySlug(e.title, e.company), org: e.company, logo: e.logo, label: e.title, dates: e.dates, kind: "work", start: m.start, end: m.end, current: isCurrent(e.dates) });
  }

  for (const g of groupByOrg(content.leadership, (l) => l.org)) {
    const roles = g.items
      .map((l) => ({ ...l, m: rangeMonths(l.dates, now) }))
      .filter((l): l is typeof l & { m: { start: number; end: number } } => l.m !== null);
    if (roles.length === 0) continue;
    const first = roles.reduce((a, b) => (b.m.start < a.m.start ? b : a));
    const last = roles.reduce((a, b) => (b.m.end > a.m.end ? b : a));
    const newest = roles.reduce((a, b) => (b.m.start > a.m.start ? b : a));
    entries.push({
      slug: entrySlug(newest.title, newest.org),
      org: g.org,
      logo: g.items[0].logo,
      label: roles.length === 1 ? roles[0].title : `${roles.length} roles`,
      dates: `${splitDates(first.dates)[0]} – ${splitDates(last.dates)[1] ?? ""}`,
      kind: "lead",
      start: first.m.start,
      end: last.m.end,
      current: roles.some((r) => isCurrent(r.dates)),
    });
  }

  return entries.sort((a, b) => a.start - b.start);
}

// Layout is computed for the chart's minimum width; wider screens only add room between labels.
const TRACK_W = 1120; // px
const LABEL_W = 184; // px
const LANE_H = 76; // px between label rows
const STEM = 22; // px from the line to the nearest label row

type Placed = Entry & { x: number; labelLeft: number; side: "above" | "below"; lane: number };

/** Puts each label above or below the line, in the nearest row where it doesn't overlap a neighbour. */
function place(entries: Entry[], pct: (m: number) => number): { placed: Placed[]; above: number; below: number } {
  const rowEnds = { above: [] as number[], below: [] as number[] };
  const placed: Placed[] = [];
  for (const e of entries) {
    const x = pct(e.start);
    const px = (x / 100) * TRACK_W;
    const left = Math.min(px, TRACK_W - LABEL_W); // labels near the end grow leftward
    let spot: { side: "above" | "below"; lane: number } | null = null;
    for (let lane = 0; !spot; lane++) {
      for (const side of ["above", "below"] as const) {
        const end = rowEnds[side][lane] ?? -Infinity;
        if (end + 12 <= left) {
          spot = { side, lane };
          break;
        }
      }
    }
    rowEnds[spot.side][spot.lane] = left + LABEL_W;
    placed.push({ ...e, x, labelLeft: (left / TRACK_W) * 100, ...spot });
  }
  return { placed, above: rowEnds.above.length, below: rowEnds.below.length };
}

/** The career on one line: a dot where each role began, its label above or below. */
export default function ExperienceTimeline({ onSelect }: { onSelect: (slug: string) => void }) {
  const [active, setActive] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  // On a narrow screen the chart scrolls sideways; start at the recent years, where most roles are.
  useEffect(() => {
    const el = scroller.current;
    const chart = el?.firstElementChild as HTMLElement | null;
    if (el && chart) el.scrollLeft = chart.offsetWidth - el.clientWidth;
  }, []);

  const now = new Date();
  const entries = buildEntries(now);
  const today = now.getFullYear() * 12 + now.getMonth();
  const firstYear = Math.floor(Math.min(...entries.map((e) => e.start)) / 12);
  const lastYear = Math.floor(Math.max(today, ...entries.map((e) => e.end)) / 12);
  const min = firstYear * 12;
  const span = (lastYear + 1) * 12 - min;
  const pct = (m: number) => Math.min(100, Math.max(0, ((m - min) / span) * 100));
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

  const { placed, above, below } = place(entries, pct);
  const axisY = STEM + above * LANE_H + 8;
  const height = axisY + 36 + below * LANE_H + 8;
  const activeEntry = placed.find((p) => p.slug === active);

  return (
    <figure className="m-0">
      {/* Legend: filled and hollow dots tell the kinds apart, not colour alone */}
      <figcaption className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
        <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-green-400" aria-hidden="true" />Work</span>
        <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full border-2 border-green-400 bg-paper-2" aria-hidden="true" />Leadership</span>
        <span className="inline-flex items-center gap-2"><span className="h-4 w-px border-l border-dashed border-green-300" aria-hidden="true" />Today</span>
        <span className="text-subtle">Hover or focus a role to see how long it ran.</span>
        <span className="text-subtle lg:hidden">Scroll sideways for earlier years.</span>
      </figcaption>

      <div ref={scroller} className="overflow-x-auto pb-2">
        <div className="relative min-w-[1120px] overflow-x-clip" style={{ height }}>
          {/* The line: solid green up to today */}
          <div className="absolute inset-x-0 h-0.5 bg-rule" style={{ top: axisY - 1 }} aria-hidden="true" />
          <div className="absolute left-0 h-0.5 bg-green-500/60" style={{ top: axisY - 1, width: `${pct(today + 1)}%` }} aria-hidden="true" />

          {/* The active role's full span, drawn on the line */}
          {activeEntry && (
            <div
              className="absolute h-1.5 rounded-full bg-green-300"
              style={{ top: axisY - 3, left: `${activeEntry.x}%`, width: `${pct(activeEntry.end + 1) - activeEntry.x}%` }}
              aria-hidden="true"
            />
          )}

          {/* Years under the line, and today */}
          {years.map((y) => (
            <div key={y} className="absolute" style={{ left: `${pct(y * 12)}%`, top: axisY }} aria-hidden="true">
              <span className="absolute left-0 top-0 h-2 w-px bg-subtle/60" />
              <span className="absolute left-1.5 top-1 text-xs text-subtle tabular-nums">{y}</span>
            </div>
          ))}
          <div className="absolute w-px border-l border-dashed border-green-300/80" style={{ left: `${pct(today + 0.5)}%`, top: axisY - 18, height: 36 }} aria-hidden="true" />

          <ol className="m-0 list-none p-0">
            {placed.map((e) => {
              const isActive = active === e.slug;
              const labelTop = e.side === "above" ? axisY - STEM - (e.lane + 1) * LANE_H + 12 : axisY + STEM + 14 + e.lane * LANE_H;
              const stemTop = e.side === "above" ? labelTop + LANE_H - 18 : axisY + 6;
              const stemBottom = e.side === "above" ? axisY - 6 : labelTop;
              return (
                <li key={e.slug}>
                  {/* Stem from the dot to its label */}
                  <span
                    className={cn("absolute w-px", isActive ? "bg-green-300" : "bg-rule")}
                    style={{ left: `${e.x}%`, top: stemTop, height: Math.max(0, stemBottom - stemTop) }}
                    aria-hidden="true"
                  />
                  {/* The dot where the role began */}
                  <span
                    className={cn(
                      "absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full",
                      e.kind === "work" ? "bg-green-400" : "border-2 border-green-400 bg-paper-2",
                      isActive && "ring-4 ring-green-400/30",
                    )}
                    style={{ left: `${e.x}%`, top: axisY }}
                    aria-hidden="true"
                  />
                  {/* The label: a link that opens this role in the list below */}
                  <a
                    href={`#role-${e.slug}`}
                    onClick={(ev) => {
                      ev.preventDefault();
                      onSelect(e.slug);
                    }}
                    onMouseEnter={() => setActive(e.slug)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(e.slug)}
                    onBlur={() => setActive(null)}
                    aria-label={`${e.label}, ${e.org}, ${displayRange(e.dates)}${e.current ? ", current" : ""}`}
                    className={cn(
                      "absolute z-10 flex items-start gap-2 rounded-lg border px-2 py-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300",
                      isActive ? "border-green-400/60 bg-paper-3" : "border-transparent bg-paper-2 hover:bg-paper-3",
                    )}
                    style={{ left: `${e.labelLeft}%`, top: labelTop, width: LABEL_W }}
                  >
                    <OrgLogo src={e.logo} name={e.org} size={20} className="mt-0.5 flex-shrink-0" />
                    <span className="flex min-w-0 flex-col">
                      <span className="text-sm font-semibold leading-snug text-ink line-clamp-2" title={e.org}>{e.org}</span>
                      <span className="block truncate text-xs text-subtle">{e.label}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </figure>
  );
}
