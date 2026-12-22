"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { content } from "@/config/content";
import { cn } from "@/lib/utils";
import { groupByOrg, isCurrent, rangeDuration, rangeMonths, displayRange } from "@/lib/experience";
import { entrySlug } from "@/lib/slugs";
import OrgLogo from "@/components/OrgLogo";
import Collapse, { COLLAPSE_SECONDS } from "@/components/Collapse";
import { cardSurface } from "@/components/GlassCard";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import RecordDeck from "@/components/RecordDeck";
import { emailIcon, linkedinIcon, primaryBtn, resumeIcon, secondaryBtn } from "@/components/ui";

type Stat = { value: string; label: string };

type Role = {
  slug: string;
  title: string;
  org: string;
  location: string;
  dates: string;
  logo: string;
  stats: Stat[];
  bullets: string[];
};

/** Current roles first (longest-running first), then past roles by when they ended, most recent first. */
function byRecency(a: Role, b: Role) {
  const ca = isCurrent(a.dates), cb = isCurrent(b.dates);
  if (ca !== cb) return ca ? -1 : 1;
  const ma = rangeMonths(a.dates), mb = rangeMonths(b.dates);
  if (!ma || !mb) return 0;
  if (ca) return ma.start - mb.start;
  return mb.end - ma.end || mb.start - ma.start;
}

const workRoles: Role[] = content.experience
  .map((e) => ({ ...e, org: e.company, slug: entrySlug(e.title, e.company) }))
  .sort(byRecency);
const leadershipRoles: Role[] = content.leadership.map((l) => ({ ...l, slug: entrySlug(l.title, l.org) }));
const education = content.education[0];
const educationSlug = entrySlug(education.school, education.degree);
// The year of the earliest role, so the copy always matches the timeline.
const firstYear = Math.floor(
  Math.min(...[...workRoles, ...leadershipRoles].map((r) => rangeMonths(r.dates)?.start ?? Infinity)) / 12,
);

// One solid surface per section (no glass); the button styles are shared from components/ui.
// Same surface as the home page panels; only the timeline overrides it, on purpose.
const panel = cn(cardSurface, "px-6 py-8 sm:px-8 lg:px-10 lg:py-10");
const rowButton =
  "group grid w-full items-center gap-x-4 gap-y-1 rounded-xl px-3 text-left transition-colors duration-150 hover:bg-paper-3 active:bg-paper-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-inset";

function Chevron({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      className={cn("h-5 w-5 flex-shrink-0 text-subtle transition-transform duration-200 motion-reduce:transition-none group-hover:text-white", isOpen && "rotate-180")}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

/** The current month, decided on the server so the built page and the browser always agree. */
const TodayContext = createContext(0);

/** "Feb. 2026 to Aug. 2026 (7 mos)". The duration depends on today's date for "Present" roles. */
function DateLine({ dates, className }: { dates: string; className?: string }) {
  const duration = rangeDuration(dates, useContext(TodayContext));
  return (
    <p className={cn("text-sm text-subtle", className)}>
      {displayRange(dates)}
      {duration && ` (${duration})`}
    </p>
  );
}

/** A section's head: one h2 at the section size and one optional line. */
function SectionHead({ title, line, id }: { title: string; line?: string; id: string }) {
  return (
    <div className="mb-8">
      <h2 id={id} className="text-section font-bold leading-[1.05] tracking-tight text-white [overflow-wrap:break-word]">
        {title}
      </h2>
      {line && <p className="mt-4 max-w-[52ch] text-lead leading-snug text-muted">{line}</p>}
    </div>
  );
}

/** The opened part of a row: the role's numbers set large, then its bullets. */
function Details({ role }: { role: Role }) {
  return (
    <div className="px-3 pb-8 pt-2">
      {role.stats.length > 0 && (
        <dl className="mb-6 flex flex-wrap gap-y-4 divide-x divide-rule">
          {role.stats.map((s) => (
            <div key={s.label} className="px-6 first:pl-0">
              <dt className="sr-only">{s.label}</dt>
              <dd className="m-0 text-3xl font-bold leading-none tracking-tight text-green-300 tabular-nums">{s.value}</dd>
              <dd className="m-0 mt-1.5 text-sm text-subtle">{s.label}</dd>
            </div>
          ))}
        </dl>
      )}
      {role.bullets.length > 0 && (
        <ul className="max-w-[75ch] space-y-2.5">
          {role.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-muted leading-relaxed">
              <span className="mt-[0.6rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Every row in Work and Leadership shares these columns, so titles, dates and figures line up down the page.
const rowGrid = "md:grid-cols-[minmax(0,1fr)_17rem_9rem_auto] md:gap-x-8";

/** The right-hand figure: the role's top number, or "Current role" when it has none. Hidden while the row is open. */
function Figure({ role, isOpen }: { role: Role; isOpen: boolean }) {
  const top = role.stats[0];
  return (
    <div className={cn("hidden text-right md:block", isOpen && "md:invisible")}>
      {top ? (
        <>
          <p className="text-2xl font-bold leading-none text-green-300 tabular-nums">{top.value}</p>
          <p className="mt-1 text-xs text-subtle">{top.label}</p>
        </>
      ) : (
        isCurrent(role.dates) && <p className="text-sm font-medium text-green-300">Current role</p>
      )}
    </div>
  );
}

/** Dates and place: under the title on phones, in their own column from md up. */
function When({ role, showPlace }: { role: Role; showPlace: boolean }) {
  return (
    <div>
      <DateLine dates={role.dates} className="md:whitespace-nowrap" />
      {showPlace && <p className="text-sm text-subtle">{role.location}</p>}
    </div>
  );
}

/** One role: a button row (or a plain row when there is nothing to open) and its details. */
function RoleRow({ role, isOpen, onToggle, head, showPlace }: { role: Role; isOpen: boolean; onToggle: () => void; head: React.ReactNode; showPlace: boolean }) {
  const panelId = `role-${role.slug}-panel`;
  const hasDetails = role.bullets.length > 0 || role.stats.length > 0;
  const cells = (
    <>
      <div className="min-w-0">
        {head}
        <div className="mt-1 md:hidden">
          <When role={role} showPlace={showPlace} />
        </div>
      </div>
      <div className="hidden md:block">
        <When role={role} showPlace={showPlace} />
      </div>
      <Figure role={role} isOpen={isOpen} />
    </>
  );
  return (
    <>
      {hasDetails ? (
        <button onClick={onToggle} aria-expanded={isOpen} aria-controls={panelId} className={cn(rowButton, "grid-cols-[minmax(0,1fr)_auto] py-5 active:bg-paper-3", rowGrid)}>
          {cells}
          <Chevron isOpen={isOpen} />
        </button>
      ) : (
        <div className={cn("grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-3 py-5", rowGrid)}>
          {cells}
          <span className="w-5" aria-hidden="true" />
        </div>
      )}
      {hasDetails && (
        <Collapse open={isOpen} id={panelId}>
          <Details role={role} />
        </Collapse>
      )}
    </>
  );
}

/** A role held at its own org: logo, title, org. */
function SingleRole({ role, isOpen, onToggle }: { role: Role; isOpen: boolean; onToggle: () => void }) {
  return (
    <li id={`role-${role.slug}`} className="scroll-mt-28 border-t border-rule first:border-t-0">
      <RoleRow
        role={role}
        isOpen={isOpen}
        onToggle={onToggle}
        showPlace
        head={
          <div className="flex items-center gap-4">
            <OrgLogo src={role.logo} name={role.org} size={44} />
            <div className="min-w-0">
              <h3 className="text-lg font-semibold leading-snug text-white">{role.title}</h3>
              <p className="text-muted">{role.org}</p>
            </div>
          </div>
        }
      />
    </li>
  );
}

/** Several roles at one org: the org once, then each role on a rail, in the same columns as every other row. */
function OrgGroup({ org, roles, openKey, onToggle }: { org: string; roles: Role[]; openKey: string | null; onToggle: (slug: string) => void }) {
  return (
    <li className="border-t border-rule pt-5 first:border-t-0">
      <div className="flex items-center gap-4 px-3">
        <OrgLogo src={roles[0].logo} name={org} size={44} />
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-snug text-white">{org}</h3>
        </div>
      </div>
      <ol className="ml-[2.125rem] pl-[calc(1.625rem-1px)]">
        {roles.map((role, i) => (
          <li key={role.slug} id={`role-${role.slug}`} className="relative scroll-mt-28">
            {/* The rail: from the logo down to the last role's dot, never past it */}
            <span
              className={cn("absolute -left-[calc(1.625rem-1px)] top-0 w-px -translate-x-1/2 bg-green-500/40", i === roles.length - 1 ? "h-8" : "bottom-0")}
              aria-hidden="true"
            />
            {/* The rail's dot, on the line beside the title; filled for a current role */}
            <span
              className={cn(
                "absolute -left-[calc(1.625rem-1px)] top-8 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full",
                isCurrent(role.dates) ? "bg-green-400" : "border-2 border-green-500/70 bg-black",
              )}
              aria-hidden="true"
            />
            <RoleRow
              role={role}
              isOpen={openKey === role.slug}
              onToggle={() => onToggle(role.slug)}
              showPlace
              head={<h4 className="text-lg font-semibold leading-snug text-white">{role.title}</h4>}
            />
          </li>
        ))}
      </ol>
    </li>
  );
}

/** A section's roles: single roles as rows, repeat orgs as groups. */
function RoleIndex({ groups, openKey, onToggle }: { groups: { org: string; items: Role[] }[]; openKey: string | null; onToggle: (slug: string) => void }) {
  return (
    <ul className="-mx-3">
      {groups.map((g) =>
        g.items.length > 1 ? (
          <OrgGroup key={g.org} org={g.org} roles={g.items} openKey={openKey} onToggle={onToggle} />
        ) : (
          <SingleRole key={g.items[0].slug} role={g.items[0]} isOpen={openKey === g.items[0].slug} onToggle={() => onToggle(g.items[0].slug)} />
        ),
      )}
    </ul>
  );
}

export default function Experience({ today }: { today: number }) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const scrollTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(scrollTimer.current), []);
  // Wait for the previous role to finish folding shut, or the page moves under the scroll.
  const scrollTo = (id: string) => {
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth", block: "start" });
    }, shouldReduceMotion ? 60 : COLLAPSE_SECONDS * 1000 + 60);
  };

  const toggle = (slug: string) => {
    const next = slug === openKey ? null : slug;
    setOpenKey(next);
    if (next) scrollTo(`role-${next}`);
  };

  // From the timeline: open the role (never close it) and bring it into view.
  const select = (slug: string) => {
    setOpenKey(slug === educationSlug ? null : slug);
    scrollTo(slug === educationSlug ? "education" : `role-${slug}`);
  };

  const workGroups = groupByOrg(workRoles, (r) => r.org);
  const leadGroups = groupByOrg(leadershipRoles, (r) => r.org).sort((a, b) => b.items.length - a.items.length);
  const educationRows = education.bullets
    .filter((b) => !/^gpa\b/i.test(b))
    .map((b) => {
      const [label, ...rest] = b.split(": ");
      if (!rest.length) return { label: "", value: b };
      // Drop honors already set large as figures (Dean's List, President's List) so they aren't said twice.
      const value = rest
        .join(": ")
        .split(", ")
        .filter((part) => !education.stats.some((st) => part.toLowerCase().startsWith(st.label.toLowerCase())))
        .join(", ");
      return { label, value };
    })
    .filter((r) => r.value);

  return (
    <TodayContext.Provider value={today}>
    <div id="experience" className="mx-auto max-w-[90rem] px-6 pb-24 pt-10 sm:px-10 lg:px-16 lg:pt-14">
      {/* 1. Hero (Banner): the head, one line, the two actions a recruiter wants */}
      <header className={cn(panel, "grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]")}>
        <div>
          <h1 className="text-display font-bold leading-[1] tracking-tight text-white [overflow-wrap:break-word]">Experience</h1>
          <p className="mt-5 max-w-[48ch] text-lead leading-snug text-muted">
            Consulting, marketing, and student leadership since {firstYear}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={content.resume} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
            {resumeIcon}
            Resume (PDF)
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={content.linkedin} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
            {linkedinIcon}
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </header>

      {/* 2. The signature: every role on one timeline */}
      <section aria-labelledby="timeline-head" className={cn(panel, "surface-depth relative mt-6 border-green-500/25")}>
        {/* The record sits beside the heading (not over the timeline), so the timeline always starts below it. */}
        <div className="flex items-start justify-between gap-8">
          <SectionHead id="timeline-head" title={`Where I've been since ${firstYear}`} line="Each dot is where a role began. Hover to see how long it lasted, click to open it." />
          <RecordDeck className="pointer-events-none -mt-2 mb-6 hidden w-32 shrink-0 lg:block xl:w-40" />
        </div>
        <ExperienceTimeline today={today} onSelect={select} />
      </section>

      {/* 3. Education (Split + Figures): the degree on the left, the three numbers set large on the right */}
      <section id="education" aria-labelledby="education-head" className={cn(panel, "mt-6 scroll-mt-28")}>
        <SectionHead id="education-head" title="Education" />
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="flex items-start gap-4">
              <OrgLogo src={education.logo} name={education.school} size={56} />
              <div className="min-w-0">
                <h3 className="text-title font-semibold leading-snug text-white">{education.school}</h3>
                <p className="mt-1 text-muted">{education.degree.replace(" | ", ", ")}</p>
                <p className="mt-1 text-sm text-subtle">
                  {displayRange(education.dates)}, {education.location}
                </p>
              </div>
            </div>
            <dl className="mt-8 divide-y divide-rule border-t border-rule">
              {educationRows.map((r) => (
                <div key={r.value} className="grid gap-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="text-sm font-semibold text-green-300">{r.label}</dt>
                  <dd className="m-0 text-muted leading-relaxed">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <dl className="grid grid-cols-3 self-start divide-x divide-rule lg:col-span-5">
            {education.stats.map((s) => (
              <div key={s.label} className="px-4 first:pl-0 lg:px-6">
                <dt className="sr-only">{s.label}</dt>
                <dd className="m-0 text-display-s font-bold leading-none tracking-tight text-green-300 tabular-nums">{s.value}</dd>
                <dd className="m-0 mt-2 text-sm text-subtle">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. Work: one index of rows, every row in the same columns */}
      <section aria-labelledby="work-head" className={cn(panel, "mt-6")}>
        <SectionHead id="work-head" title="Work" />
        <RoleIndex groups={workGroups} openKey={openKey} onToggle={toggle} />
      </section>

      {/* 5. Leadership: the same index, biggest org first */}
      <section aria-labelledby="lead-head" className={cn(panel, "mt-6")}>
        <SectionHead id="lead-head" title="Leadership & involvement" />
        <RoleIndex groups={leadGroups} openKey={openKey} onToggle={toggle} />
      </section>

      {/* 6. Skills beside the close: the tools, then the hero's actions once more */}
      <section aria-labelledby="skills-head" className={cn(panel, "mt-6 grid gap-10 lg:grid-cols-12 lg:gap-8")}>
        <div className="lg:col-span-7">
          <h2 id="skills-head" className="mb-6 text-section font-bold leading-[1.05] tracking-tight text-white">Skills</h2>
          <ul className="flex flex-wrap gap-2.5">
            {content.skills.map((s) => (
              <li key={s} className="rounded-lg border border-rule bg-paper-2 px-3.5 py-1.5 text-white">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-8">
          <p className="text-title font-semibold leading-snug text-white">Want the one-page version?</p>
          <p className="mt-2 text-muted">Download my resume or reach out directly.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={content.resume} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
              {resumeIcon}
              Resume (PDF)
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${content.email}`} className={secondaryBtn}>
              {emailIcon}
              Email
            </a>
            <a href={content.linkedin} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
              {linkedinIcon}
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
    </TodayContext.Provider>
  );
}
