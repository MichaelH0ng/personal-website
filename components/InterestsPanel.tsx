"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { interestSlug } from "@/lib/slugs";
import { cardSurface } from "@/components/GlassCard";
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
      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft hover:text-ink rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      View details
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  );
}

export function InterestsPanel({ interests }: { interests: Interest[] }) {
  const [selected, setSelected] = useState(interests[0]);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      {/* Desktop: a list on the left, the chosen interest on the right */}
      <div className="hidden items-start gap-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)]">
        <div className={cn(cardSurface, "flex flex-col gap-1 p-3")}>
          {interests.map((interest) => {
            const active = interest.name === selected.name;
            return (
              <button
                key={interest.name}
                onClick={() => setSelected(interest)}
                aria-pressed={active}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400",
                  active ? "bg-accent-dark text-ink" : "text-muted hover:bg-white/5 hover:text-ink",
                )}
              >
                <span className={active ? "text-accent-soft" : "text-subtle"}>
                  <Icon name={interest.name} className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">{interest.name}</span>
              </button>
            );
          })}
        </div>

        <div className={cn(cardSurface, "overflow-hidden")}>
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18, ease: "easeInOut" }}
              className="p-8"
            >
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-green-500/20 bg-accent-deep text-accent">
                  <Icon name={selected.name} className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-ink">{selected.name}</h3>
              </div>

              <Description text={selected.description} className="leading-relaxed text-muted" />
              <DetailLink name={selected.name} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile: accordion */}
      <div className="flex flex-col gap-3 lg:hidden">
        {interests.map((interest) => {
          const open = expanded === interest.name;
          return (
            <div key={interest.name} className={cn(cardSurface, "overflow-hidden")}>
              <button
                onClick={() => setExpanded(open ? null : interest.name)}
                aria-expanded={open}
                aria-controls={`interest-${interestSlug(interest.name)}`}
                className="flex w-full items-center gap-3 px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-400"
              >
                <span className={open ? "text-accent-soft" : "text-subtle"}>
                  <Icon name={interest.name} className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-ink">{interest.name}</span>
                <span className={cn("ml-auto text-muted transition-transform duration-200", open && "rotate-180")}>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={`interest-${interestSlug(interest.name)}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <div className="px-5 pb-6">
                      <Description text={interest.description} className="text-sm leading-relaxed text-muted" />
                      <DetailLink name={interest.name} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </>
  );
}
