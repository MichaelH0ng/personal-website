"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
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
function buildEntries(today: number): Entry[] {
  const entries: Entry[] = [];

  for (const e of content.experience) {
    const m = rangeMonths(e.dates, today);
    if (!m) continue;
    entries.push({ slug: entrySlug(e.title, e.company), org: e.company, logo: e.logo, label: e.title, dates: e.dates, kind: "work", start: m.start, end: m.end, current: isCurrent(e.dates) });
  }

  for (const g of groupByOrg(content.leadership, (l) => l.org)) {
    const roles = g.items
      .map((l) => ({ ...l, m: rangeMonths(l.dates, today) }))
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
const LANE_H = 92; // px between label rows (room for a two-line org and a two-line role)
const QUIET_W = 16; // % of the line given to the quiet years before the busy stretch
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

/** The career on one line: a dot where each role began, its label above or below. `today` is the current month, as months since year 0. */
export default function ExperienceTimeline({ today, onSelect }: { today: number; onSelect: (slug: string) => void }) {
  const [active, setActive] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  // On a narrow screen the chart scrolls sideways; start at the recent years, where most roles are.
  useEffect(() => {
    const el = scroller.current;
    const chart = el?.firstElementChild as HTMLElement | null;
    if (!el || !chart) return;
    // Scroll to the end, then back off until no label is cut by the left edge.
    const labels = [...chart.querySelectorAll<HTMLElement>("a[data-label]")].map((a) => ({ left: a.offsetLeft, right: a.offsetLeft + a.offsetWidth }));
    let target = chart.offsetWidth - el.clientWidth;
    for (let moved = true; moved; ) {
      moved = false;
      for (const l of labels) {
        if (l.left < target && l.right > target) {
          target = l.left;
          moved = true;
        }
      }
    }
    el.scrollLeft = Math.max(0, target - 8);
  }, []);

  const entries = buildEntries(today);
  const firstYear = Math.floor(Math.min(...entries.map((e) => e.start)) / 12);
  const lastYear = Math.floor(Math.max(today, ...entries.map((e) => e.end)) / 12);
  const min = firstYear * 12;
  const max = (lastYear + 1) * 12;
  // The years before the third role are quiet; squeeze them so the busy years get the room.
  const breakAt = Math.max(min, Math.floor((entries[2]?.start ?? min) / 12) * 12);
  const pct = (m: number) => {
    const c = Math.min(max, Math.max(min, m));
    if (breakAt <= min) return ((c - min) / (max - min)) * 100;
    return c < breakAt ? ((c - min) / (breakAt - min)) * QUIET_W : QUIET_W + ((c - breakAt) / (max - breakAt)) * (100 - QUIET_W);
  };
  const [focusIdx, setFocusIdx] = useState(0);
  const labelRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  // One tab stop for the whole chart; arrow keys move between roles.
  const onKey = (ev: React.KeyboardEvent, i: number) => {
    const last = labelRefs.current.length - 1;
    const next = ev.key === "ArrowRight" || ev.key === "ArrowDown" ? Math.min(last, i + 1) : ev.key === "ArrowLeft" || ev.key === "ArrowUp" ? Math.max(0, i - 1) : ev.key === "Home" ? 0 : ev.key === "End" ? last : null;
    if (next === null) return;
    ev.preventDefault();
    setFocusIdx(next);
    labelRefs.current[next]?.focus();
  };
  // The playhead: sweeps once from the left edge of view to today the first time the chart is seen.
  // null means it isn't running, so every role is lit (also the case for reduced motion).
  const [head, setHead] = useState<number | null>(null);
  const seen = useInView(scroller, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion() ?? false;
  const todayPct = pct(today + 0.5);
  useEffect(() => {
    const el = scroller.current;
    const chart = el?.firstElementChild as HTMLElement | null;
    if (!seen || reduceMotion || !el || !chart) return;
    const sweep = animate((el.scrollLeft / chart.offsetWidth) * 100, todayPct, {
      duration: 1.8,
      ease: "linear",
      onUpdate: setHead,
      onComplete: () => setHead(null),
    });
    return () => sweep.stop();
  }, [seen, reduceMotion, todayPct]);
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

  const { placed, above, below } = place(entries, pct);
  const axisY = STEM + above * LANE_H + 8;
  const height = axisY + 36 + below * LANE_H + 8;
  const activeEntry = placed.find((p) => p.slug === active);

  return (
    <figure className="m-0">
      <figcaption className="mb-2 text-sm text-subtle lg:sr-only">
        Scroll sideways for earlier years.
        <span className="sr-only"> Use the arrow keys to move between roles.</span>
      </figcaption>

      <div ref={scroller} className="overflow-x-auto pb-2">
        <div className="relative min-w-[1120px] overflow-x-clip" style={{ height }}>
          {/* The line: solid green up to today */}
          <div className="absolute inset-x-0 h-0.5 bg-rule" style={{ top: axisY - 1 }} aria-hidden="true" />
          <div className="absolute left-0 h-0.5 bg-green-500/60" style={{ top: axisY - 1, width: `${pct(today + 1)}%` }} aria-hidden="true" />

          {head !== null && (
            <div className="absolute z-20 w-0.5 -translate-x-1/2 bg-green-300 shadow-[0_0_12px_2px_var(--glow-edge)]" style={{ left: `${head}%`, top: 0, bottom: 0 }} aria-hidden="true" />
          )}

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
          <div className="absolute w-px border-l border-dashed border-green-300/80" style={{ left: `${pct(today + 0.5)}%`, top: axisY - 18, height: 36 }} aria-hidden="true">
            <span className="absolute right-1.5 top-[22px] text-xs font-medium text-green-300">Today</span>
          </div>

          {/* Break mark where the quiet early years are squeezed */}
          {breakAt > min && (
            <span
              className="absolute -translate-x-1/2 -translate-y-1/2 px-1 text-sm font-semibold leading-none text-subtle"
              style={{ left: `${QUIET_W}%`, top: axisY }}
              aria-hidden="true"
            >
              {"//"}
            </span>
          )}

          <ol className="m-0 list-none p-0">
            {placed.map((e, i) => {
              const isActive = active === e.slug;
              const ahead = head !== null && e.x > head; // the playhead hasn't reached it yet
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
                      "transition-[background-color,box-shadow] duration-300",
                      ahead ? "bg-rule" : "bg-green-400",
                      head !== null && !ahead && "shadow-[0_0_10px_2px_var(--glow-edge)]",
                      isActive && "ring-4 ring-green-400/30",
                    )}
                    style={{ left: `${e.x}%`, top: axisY }}
                    aria-hidden="true"
                  />
                  {/* The label: a link that opens this role in the list below */}
                  <a
                    ref={(el) => {
                      labelRefs.current[i] = el;
                    }}
                    data-label
                    tabIndex={i === focusIdx ? 0 : -1}
                    onKeyDown={(ev) => onKey(ev, i)}
                    href={`#role-${e.slug}`}
                    onClick={(ev) => {
                      ev.preventDefault();
                      onSelect(e.slug);
                    }}
                    onMouseEnter={() => setActive(e.slug)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => {
                      setActive(e.slug);
                      setFocusIdx(i);
                    }}
                    onBlur={() => setActive(null)}
                    aria-label={`${e.label}, ${e.org}, ${displayRange(e.dates)}${e.current ? ", current" : ""}`}
                    className={cn(
                      "absolute z-10 flex items-start gap-2 rounded-lg border px-2 py-1.5 transition-[color,background-color,border-color,opacity] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                      ahead && !isActive && "opacity-35",
                      isActive ? "border-green-400/60 bg-accent-dark" : "border-white/5 bg-black/40 hover:bg-accent-dark",
                    )}
                    style={{ left: `${e.labelLeft}%`, top: labelTop, width: LABEL_W }}
                  >
                    <OrgLogo src={e.logo} name={e.org} size={20} className="mt-0.5 flex-shrink-0" />
                    <span className="flex min-w-0 flex-col">
                      <span className="text-sm font-semibold leading-snug text-ink line-clamp-2" title={e.org}>{e.org}</span>
                      <span className="text-xs leading-snug text-subtle line-clamp-2">{e.label}</span>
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
