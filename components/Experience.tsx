"use client";

import { useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { content } from "@/config/content";
import { cn } from "@/lib/utils";
import { groupByOrg, isCurrent, rangeDuration, rangeMonths, spanDuration, displayRange } from "@/lib/experience";
import { entrySlug } from "@/lib/slugs";
import OrgLogo from "@/components/OrgLogo";
import { cardSurface } from "@/components/GlassCard";
import ExperienceTimeline from "@/components/ExperienceTimeline";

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

const workRoles: Role[] = content.experience.map((e) => ({ ...e, org: e.company, slug: entrySlug(e.title, e.company) }));
const leadershipRoles: Role[] = content.leadership.map((l) => ({ ...l, slug: entrySlug(l.title, l.org) }));
const education = content.education[0];
const educationSlug = entrySlug(education.school, education.degree);
// The year of the earliest role, so the copy always matches the timeline.
const firstYear = Math.floor(
  Math.min(...[...workRoles, ...leadershipRoles].map((r) => rangeMonths(r.dates)?.start ?? Infinity)) / 12,
);

// One solid surface per section (no glass), one primary button style, one outlined style.
// Same surface as the home page panels; the timeline and the closing band override it on purpose.
const panel = cn(cardSurface, "px-6 py-10 sm:px-10 lg:px-14 lg:py-14");
const primaryBtn =
  "inline-flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 text-sm font-semibold text-accent-ink transition-[background-color,transform] duration-200 hover:bg-green-400 active:scale-[0.97] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";
const secondaryBtn =
  "inline-flex items-center gap-2 rounded-xl border border-green-400/50 px-5 py-3 text-sm font-medium text-green-300 transition-colors duration-200 hover:bg-green-500/10 hover:text-white active:bg-green-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";
const rowButton =
  "group grid w-full items-center gap-x-4 gap-y-1 rounded-xl px-3 text-left transition-colors duration-150 hover:bg-paper-3 active:bg-paper-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-inset";
const detailsLink =
  "inline-flex rounded-sm text-sm font-medium text-green-300 underline decoration-green-300/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

const resumeIcon = (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);
const linkedinIcon = (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const emailIcon = (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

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

/** "Feb. 2026 to Aug. 2026 (7 mos)". The duration depends on today's date for "Present" roles. */
function DateLine({ dates, className }: { dates: string; className?: string }) {
  const duration = rangeDuration(dates);
  return (
    <p className={cn("text-sm text-subtle", className)} suppressHydrationWarning>
      {displayRange(dates)}
      {duration && ` (${duration})`}
    </p>
  );
}

/** A section's head: one h2 at the section size and one optional line. */
function SectionHead({ title, line, id }: { title: string; line?: string; id: string }) {
  return (
    <div className="mb-10 lg:mb-12">
      <h2 id={id} className="text-section font-bold leading-[1.05] tracking-tight text-white [overflow-wrap:break-word]">
        {title}
      </h2>
      {line && <p className="mt-4 max-w-[52ch] text-lead leading-snug text-muted">{line}</p>}
    </div>
  );
}

/** The opened part of a row: the role's numbers set large, its bullets, and a link to its own page. */
function Details({ role, id, inset = true }: { role: Role; id: string; inset?: boolean }) {
  return (
    <div id={id} className={cn("pb-8 pt-2 pl-3", inset && "sm:pl-[4.75rem]")}>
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
        <ul className="mb-5 max-w-[75ch] space-y-2.5">
          {role.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-muted leading-relaxed">
              <span className="mt-[0.6rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
      )}
      <Link href={`/experience/${role.slug}`} className={detailsLink}>
        Full details for {role.title}
      </Link>
    </div>
  );
}

/** One row of the index: logo, role and org, dates, the role's lead number. The first row is set larger. */
function IndexRow({ role, isOpen, onToggle, lead, compact }: { role: Role; isOpen: boolean; onToggle: () => void; lead?: boolean; compact?: boolean }) {
  const panelId = `role-${role.slug}-panel`;
  const top = role.stats[0];
  const hasDetails = role.bullets.length > 0 || role.stats.length > 0;

  const cells = (
    <>
      <OrgLogo src={role.logo} name={role.org} size={lead ? 56 : 44} />
      <div className="min-w-0">
        <h3 className={cn("font-semibold leading-snug text-white", lead ? "text-title" : "text-lg")}>{role.title}</h3>
        <p className="text-muted">{role.org}</p>
        <div className={compact ? undefined : "md:hidden"}>
          <DateLine dates={role.dates} />
          <p className="text-sm text-subtle">{role.location}</p>
        </div>
      </div>
      {!compact && (
        <div className="hidden md:block">
          <DateLine dates={role.dates} className="whitespace-nowrap" />
          <p className="text-sm text-subtle">{role.location}</p>
        </div>
      )}
      <div className={cn("hidden text-right", !compact && "md:block", isOpen && "md:invisible")}>
        {!top && isCurrent(role.dates) && <p className="text-sm font-medium text-green-300">Current role</p>}
        {top && (
          <>
            <p className={cn("font-bold leading-none text-green-300 tabular-nums", lead ? "text-3xl" : "text-2xl")}>{top.value}</p>
            <p className="mt-1 text-xs text-subtle">{top.label}</p>
          </>
        )}
      </div>
    </>
  );
  const grid = compact
    ? "grid-cols-[auto_minmax(0,1fr)_auto]"
    : "grid-cols-[auto_minmax(0,1fr)_auto] md:grid-cols-[auto_minmax(0,1fr)_17rem_9rem_auto] md:gap-x-8";

  return (
    <li id={`role-${role.slug}`} className="scroll-mt-28 border-t border-rule first:border-t-0">
      {hasDetails ? (
        <button onClick={onToggle} aria-expanded={isOpen} aria-controls={panelId} className={cn(rowButton, grid, "active:bg-paper-3", lead ? "py-7" : "py-5")}>
          {cells}
          <Chevron isOpen={isOpen} />
        </button>
      ) : (
        <div className={cn("grid items-center gap-x-4 gap-y-1 px-3", grid, "py-5")}>
          {cells}
          <span className="w-5" aria-hidden="true" />
        </div>
      )}
      {isOpen && hasDetails && <Details role={role} id={panelId} />}
    </li>
  );
}

/** Several roles at one org: the org once, then its roles on a rail, newest first as listed. */
function OrgTimeline({ org, roles, openKey, onToggle }: { org: string; roles: Role[]; openKey: string | null; onToggle: (slug: string) => void }) {
  const span = spanDuration(roles.map((r) => r.dates));
  return (
    <div>
      <div className="flex items-center gap-4 px-3 pb-2">
        <OrgLogo src={roles[0].logo} name={org} size={44} />
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-snug text-white">{org}</h3>
          <p className="text-sm text-muted" suppressHydrationWarning>
            {roles.length} roles{span && `, ${span}`}
          </p>
          <p className="text-sm text-subtle">{roles[0].location}</p>
        </div>
      </div>
      <ol>
        {roles.map((role, i) => {
          const isOpen = openKey === role.slug;
          const panelId = `role-${role.slug}-panel`;
          const current = isCurrent(role.dates);
          const hasDetails = role.bullets.length > 0 || role.stats.length > 0;
          const title = (
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold leading-snug text-white">{role.title}</h4>
              <DateLine dates={role.dates} />
            </div>
          );
          return (
            <li key={role.slug} id={`role-${role.slug}`} className="relative flex scroll-mt-28">
              {/* The rail: a line through every role, a dot at each title; the current role's dot is filled */}
              <div className="relative w-[3.25rem] flex-shrink-0" aria-hidden="true">
                <span
                  className={cn("absolute left-1/2 w-px -translate-x-1/2 bg-green-500/40", i === 0 ? "top-6 bottom-0" : i === roles.length - 1 ? "top-0 h-6" : "inset-y-0")}
                />
                <span
                  className={cn(
                    "absolute left-1/2 top-6 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full",
                    current ? "bg-green-400" : "border-2 border-green-500/70 bg-black",
                  )}
                />
              </div>
              <div className="min-w-0 flex-1">
                {hasDetails ? (
                  <button onClick={() => onToggle(role.slug)} aria-expanded={isOpen} aria-controls={panelId} className={cn(rowButton, "grid-cols-[minmax(0,1fr)_auto] py-3")}>
                    {title}
                    <Chevron isOpen={isOpen} />
                  </button>
                ) : (
                  <div className="px-3 py-3">{title}</div>
                )}
                {isOpen && hasDetails && <Details role={role} id={panelId} inset={false} />}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Experience() {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const scrollTo = (slug: string) =>
    setTimeout(() => {
      document.getElementById(`role-${slug}`)?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth", block: "start" });
    }, 60);

  const toggle = (slug: string) => {
    const next = slug === openKey ? null : slug;
    setOpenKey(next);
    if (next) scrollTo(next);
  };

  // From the timeline: open the role (never close it) and bring it into view.
  const select = (slug: string) => {
    setOpenKey(slug === educationSlug ? null : slug);
    scrollTo(slug === educationSlug ? "education" : slug);
  };

  const workGroups = groupByOrg(workRoles, (r) => r.org);
  const leadGroups = groupByOrg(leadershipRoles, (r) => r.org).sort((a, b) => b.items.length - a.items.length);
  const [leadLeft, ...leadRest] = leadGroups;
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
          <a href="/MichaelHong_Resume.pdf" target="_blank" rel="noopener noreferrer" className={primaryBtn}>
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

      {/* 2. Education (Split + Figures): the degree on the left, the three numbers set large on the right */}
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
            <p className="mt-6">
              <Link href={`/experience/${educationSlug}`} className={detailsLink}>
                Full details for {education.school}
              </Link>
            </p>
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

      {/* 3. The signature: every role on one timeline */}
      <section aria-labelledby="timeline-head" className={cn(panel, "mt-16 border-green-500/25 bg-accent-deep lg:mt-28")}>
        <SectionHead id="timeline-head" title={`Where I've been since ${firstYear}`} line="Each dot marks where a role began. Pick one to open it below." />
        <ExperienceTimeline onSelect={select} />
      </section>

      {/* 4. Work (Index): full-width rows, the first opened as the example */}
      <section aria-labelledby="work-head" className={cn(panel, "mt-16 lg:mt-28")}>
        <SectionHead id="work-head" title="Work" line={`${workRoles.length} roles, newest first. Open any row for the numbers.`} />
        <ul className="-mx-3">
          {workGroups.map((g, gi) =>
            g.items.length > 1 ? (
              <li key={g.org} className="border-t border-rule py-4 first:border-t-0">
                <OrgTimeline org={g.org} roles={g.items} openKey={openKey} onToggle={toggle} />
              </li>
            ) : (
              <IndexRow key={g.items[0].slug} role={g.items[0]} lead={gi === 0} isOpen={openKey === g.items[0].slug} onToggle={() => toggle(g.items[0].slug)} />
            ),
          )}
        </ul>
      </section>

      {/* 5. Leadership: the biggest org on a full-width rail, the rest side by side beneath it */}
      <section aria-labelledby="lead-head" className={cn(panel, "mt-6")}>
        <SectionHead id="lead-head" title="Leadership & involvement" line={`${leadershipRoles.length} roles across ${leadGroups.length} organizations.`} />
        <div className="space-y-10">
          {leadLeft && (
            <div className="-mx-3">
              {leadLeft.items.length > 1 ? (
                <OrgTimeline org={leadLeft.org} roles={leadLeft.items} openKey={openKey} onToggle={toggle} />
              ) : (
                <ul>
                  <IndexRow compact role={leadLeft.items[0]} isOpen={openKey === leadLeft.items[0].slug} onToggle={() => toggle(leadLeft.items[0].slug)} />
                </ul>
              )}
            </div>
          )}
          <div className="-mx-3 grid gap-10 border-t border-rule pt-10 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-rule">
            {leadRest.map((g, i) => (
              <div key={g.org} className={cn(i % 2 === 0 ? "lg:pr-8" : "lg:pl-8")}>
                {g.items.length > 1 ? (
                  <OrgTimeline org={g.org} roles={g.items} openKey={openKey} onToggle={toggle} />
                ) : (
                  <ul>
                    <IndexRow compact role={g.items[0]} isOpen={openKey === g.items[0].slug} onToggle={() => toggle(g.items[0].slug)} />
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Skills beside the close: the tools, then the hero's actions once more */}
      <section aria-labelledby="skills-head" className={cn(panel, "mt-16 grid gap-12 border-transparent bg-paper-3 lg:mt-28 lg:grid-cols-12 lg:gap-8")}>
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
            <a href="/MichaelHong_Resume.pdf" target="_blank" rel="noopener noreferrer" className={primaryBtn}>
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
  );
}
