"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { interestSlug } from "@/lib/slugs";
import { cn } from "@/lib/utils";

interface Interest {
  name: string;
  photos: string[];
  description: string;
}

const iconPaths: Record<string, string | string[]> = {
  Calisthenics: "M3 10v4M6 8v8M18 8v8M21 10v4M6 12h12",
  Guitar: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
  Piano: "M4 5h16v14H4zM9 5v14M15 5v14M9 12h0M6.5 5v7M11.5 5v7M17.5 5v7",
  Running: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  "Singing/Songwriting": "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z",
  Soccer: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
};

const fallbackPath = "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z";

function Icon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  const path = iconPaths[name] ?? fallbackPath;
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      {Array.isArray(path)
        ? path.map((p, i) => <path key={i} strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={p} />)
        : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={path} />}
    </svg>
  );
}

function Description({ text, className }: { text: string; className: string }) {
  if (!text) return <p className="text-subtle text-sm italic">No details added yet.</p>;
  return (
    <div className="space-y-4">
      {text.split("\n\n").map((para, i) => (
        <p key={i} className={className}>{para}</p>
      ))}
    </div>
  );
}

function DetailLink({ name }: { name: string }) {
  return (
    <Link
      href={`/about/${interestSlug(name)}`}
      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft hover:text-ink rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      Read the full page
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  );
}

/** The story's first sentence, shown on the closed row. */
function hook(text: string) {
  const first = text.split("\n\n")[0];
  return first.split(/(?<=[.!?])\s+/)[0];
}

/** One row per interest: name and first line, opening to the whole story in place. */
export function InterestsPanel({ interests }: { interests: Interest[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {interests.map((interest) => {
        const isOpen = open === interest.name;
        const id = `interest-${interestSlug(interest.name)}`;
        return (
          <li key={interest.name}>
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : interest.name)}
                aria-expanded={isOpen}
                aria-controls={id}
                className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 rounded-xl px-3 py-5 text-left transition-colors duration-150 hover:bg-paper-3 active:bg-paper-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-400 md:grid-cols-[auto_18rem_minmax(0,1fr)_auto] md:gap-x-6"
              >
                <span
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-150",
                    isOpen ? "border-green-400/60 bg-accent-dark text-accent-soft" : "border-rule bg-paper-2 text-accent",
                  )}
                >
                  <Icon name={interest.name} className="h-5 w-5" />
                </span>
                {/* Zero-width space after "/" lets long names like "Singing/Songwriting" wrap there instead of overlapping. */}
                <span className="min-w-0 text-title font-semibold leading-snug text-ink">{interest.name.replace(/\//g, "/\u200B")}</span>
                <span className="col-span-3 col-start-1 row-start-2 text-sm text-subtle line-clamp-2 md:col-span-1 md:col-start-3 md:row-start-1 md:text-base md:line-clamp-1">
                  {isOpen ? "" : hook(interest.description)}
                </span>
                <svg
                  className={cn("col-start-3 row-start-1 h-5 w-5 text-subtle transition-transform duration-200 group-hover:text-ink md:col-start-4", isOpen && "rotate-180")}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="max-w-[68ch] px-3 pb-8 pt-1 md:pl-[calc(2.75rem+1.5rem+0.75rem)]"
                >
                  <Description text={interest.description} className="leading-relaxed text-muted" />
                  <DetailLink name={interest.name} />
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
