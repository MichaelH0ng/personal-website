"use client";

import { useEffect, useRef } from "react";
import { content } from "@/config/content";
import { cn } from "@/lib/utils";
import { displayRange, groupByOrg, isCurrent, rangeMonths } from "@/lib/experience";
import { entrySlug } from "@/lib/slugs";
import OrgLogo from "@/components/OrgLogo";

type Kind = "school" | "work" | "lead";

type Bar = {
  slug: string;
  title: string;
  org: string;
  dates: string;
  kind: Kind;
  start: number;
  end: number;
  current: boolean;
  lane: number;
};

type Row = { org: string; logo: string; bars: Bar[]; lanes: number };

/** Every role and the degree as bars, grouped into one row per org. */
function buildRows(now: Date): Row[] {
  const items = [
    ...content.education.map((e) => ({ title: e.degree.split("|")[0].trim(), org: e.school, dates: e.dates, logo: e.logo, kind: "school" as Kind, slug: entrySlug(e.school, e.degree) })),
    ...content.experience.map((e) => ({ title: e.title, org: e.company, dates: e.dates, logo: e.logo, kind: "work" as Kind, slug: entrySlug(e.title, e.company) })),
    ...content.leadership.map((l) => ({ title: l.title, org: l.org, dates: l.dates, logo: l.logo, kind: "lead" as Kind, slug: entrySlug(l.title, l.org) })),
  ];

  const rows = groupByOrg(items, (i) => i.org).map((g) => {
    // Pack overlapping roles at the same org into lanes so bars never sit on top of each other.
    const laneEnds: number[] = [];
    const bars: Bar[] = [];
    const sorted = g.items
      .map((i) => ({ ...i, m: rangeMonths(i.dates, now) }))
      .filter((i): i is typeof i & { m: { start: number; end: number } } => i.m !== null)
      .sort((a, b) => a.m.start - b.m.start);
    for (const i of sorted) {
      let lane = laneEnds.findIndex((end) => end < i.m.start);
      if (lane === -1) {
        lane = laneEnds.length;
        laneEnds.push(i.m.end);
      } else {
        laneEnds[lane] = i.m.end;
      }
      bars.push({ slug: i.slug, title: i.title, org: i.org, dates: i.dates, kind: i.kind, start: i.m.start, end: i.m.end, current: isCurrent(i.dates), lane });
    }
    return { org: g.org, logo: g.items[0].logo, bars, lanes: Math.max(1, laneEnds.length) };
  });

  return rows.filter((r) => r.bars.length > 0).sort((a, b) => a.bars[0].start - b.bars[0].start);
}

const barStyle: Record<Kind, string> = {
  work: "bg-green-400",
  lead: "bg-green-400/25 ring-1 ring-inset ring-green-400",
  school: "bg-subtle/60",
};

const LANE = 16; // px per lane
const LABEL_W = "var(--label-w)"; // narrower on phones so the bars get the room

/** The career at a glance: one bar per role from the first job to graduation. Clicking a bar opens that role below. */
export default function ExperienceTimeline({ onSelect }: { onSelect: (slug: string) => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  // On a narrow screen the chart scrolls sideways; start at the recent years, where most roles are.
  useEffect(() => {
    const el = scroller.current;
    const chart = el?.firstElementChild as HTMLElement | null;
    if (el && chart) el.scrollLeft = chart.offsetWidth - el.clientWidth;
  }, []);
  const now = new Date();
  const rows = buildRows(now);
  const allBars = rows.flatMap((r) => r.bars);
  const today = now.getFullYear() * 12 + now.getMonth();
  const firstYear = Math.floor(Math.min(...allBars.map((b) => b.start)) / 12);
  const lastYear = Math.floor(Math.max(today, ...allBars.map((b) => b.end)) / 12);
  const min = firstYear * 12;
  const span = (lastYear + 1) * 12 - min;
  const pct = (m: number) => ((m - min) / span) * 100;
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

  return (
    <figure className="m-0">
      {/* Legend: shape and fill tell the kinds apart, not colour alone */}
      <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted mb-6">
        <span className="inline-flex items-center gap-2"><span className="h-2.5 w-6 rounded-full bg-green-400" aria-hidden="true" />Work</span>
        <span className="inline-flex items-center gap-2"><span className="h-2.5 w-6 rounded-full bg-green-400/25 ring-1 ring-inset ring-green-400" aria-hidden="true" />Leadership</span>
        <span className="inline-flex items-center gap-2"><span className="h-2.5 w-6 rounded-full bg-subtle/60" aria-hidden="true" />School</span>
        <span className="inline-flex items-center gap-2"><span className="h-4 w-px border-l border-dashed border-green-300" aria-hidden="true" />Today</span>
        <span className="lg:hidden text-subtle">Scroll sideways to see every year.</span>
      </figcaption>

      <div ref={scroller} className="overflow-x-auto pt-9 pb-2">
        <div className="relative overflow-x-clip min-w-[680px] [--label-w:7.5rem] sm:min-w-[760px] sm:[--label-w:13rem]">
          {/* Year grid and today line, drawn across every row */}
          <div className="pointer-events-none absolute inset-y-0 right-0" style={{ left: LABEL_W }} aria-hidden="true">
            {years.map((y) => (
              <div key={y} className="absolute inset-y-0 border-l border-rule" style={{ left: `${pct(y * 12)}%` }}>
                <span className="absolute -top-7 -translate-x-1/2 text-xs text-subtle tabular-nums">{y}</span>
              </div>
            ))}
            <div className="absolute inset-y-0 border-l border-dashed border-green-300/80" style={{ left: `${pct(today + 0.5)}%` }} />
          </div>

          <ul className="relative">
            {rows.map((row) => (
              <li
                key={row.org}
                className="grid items-center border-b border-rule last:border-b-0"
                style={{ gridTemplateColumns: `${LABEL_W} minmax(0, 1fr)` }}
              >
                <div className="sticky left-0 z-10 flex items-center gap-3 bg-paper-2 py-3 pr-3 sm:pr-4">
                  <OrgLogo src={row.logo} name={row.org} size={24} className="hidden sm:block" />
                  <span className="text-xs text-ink leading-snug sm:text-sm">{row.org}</span>
                </div>
                <div className="relative" style={{ height: row.lanes * LANE + 24 }}>
                  {row.bars.map((bar) => (
                    <a
                      key={bar.slug}
                      href={`#role-${bar.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelect(bar.slug);
                      }}
                      aria-label={`${bar.title}, ${bar.org}, ${displayRange(bar.dates)}`}
                      className={cn(
                        "group absolute h-2.5 rounded-full transition-[filter] duration-150 hover:brightness-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-2",
                        barStyle[bar.kind],
                      )}
                      style={{
                        left: `${pct(bar.start)}%`,
                        width: `max(${pct(bar.end + 1) - pct(bar.start)}%, 10px)`,
                        top: 12 + bar.lane * LANE + 3,
                      }}
                    >
                      {/* Tooltip: instant on keyboard focus, after a short pause on hover */}
                      <span
                        className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 whitespace-nowrap rounded-md border border-rule bg-paper-3 px-2.5 py-1.5 text-xs text-ink opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-hover:delay-300 group-focus-visible:opacity-100 group-focus-visible:delay-0"
                        aria-hidden="true"
                      >
                        <span className="font-semibold">{bar.title}</span>
                        <span className="text-subtle">, {displayRange(bar.dates)}</span>
                      </span>
                      {bar.current && <span className="sr-only">, current</span>}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
