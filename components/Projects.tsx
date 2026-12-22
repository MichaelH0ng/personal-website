"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { content } from "@/config/content";
import { cn } from "@/lib/utils";
import { cardSurface } from "@/components/GlassCard";
import { chatIcon, emailIcon, primaryBtn, secondaryBtn } from "@/components/ui";
import BuildsShowcase from "@/components/BuildsShowcase";
import AudioPlayer from "@/components/AudioPlayer";

/** Same surface and padding as the About and Experience panels. */
const panel = cn(cardSurface, "px-6 py-8 sm:px-8 lg:px-10 lg:py-10");
const sectionHead = "text-section font-bold leading-[1.05] tracking-tight text-ink";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const;

type Project = {
  title: string;
  type: string;
  description: string;
  audioSrc: string;
  embedUrl: string;
  link: string;
};

function ProjectCard({ project, i }: { project: Project; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
    >
      <div className="rounded-xl border border-rule bg-paper-2 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-green-600 to-green-400" aria-hidden="true" />
        <div className="p-6">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          <p className="text-sm text-subtle mb-3">{project.type}</p>

          {project.audioSrc ? (
            <AudioPlayer src={project.audioSrc} title={project.title} />
          ) : project.embedUrl ? (
            <iframe
              src={project.embedUrl}
              className="w-full h-40 rounded-xl border border-white/10"
              loading="lazy"
              allow="autoplay; encrypted-media"
            />
          ) : null}

          {project.description ? (
            <p className="text-muted leading-relaxed text-sm mt-4">{project.description}</p>
          ) : null}

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-green-400 text-sm font-medium hover:text-green-300 transition-colors"
            >
              Listen
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  // Music entries stay hidden until they have a track, embed or link.
  const tracks = content.projects.filter((p) => p.audioSrc || p.embedUrl || p.link);

  return (
    <div id="projects" className="mx-auto max-w-[90rem] px-6 pb-24 pt-10 sm:px-10 lg:px-16 lg:pt-14">

      {/* Hero: the head and one line */}
      <header className={cn(panel, "grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]")}>
        <div>
          <h1 className="text-display font-bold leading-[1] tracking-tight text-ink [overflow-wrap:break-word]">Projects</h1>
          <p className="mt-5 max-w-[48ch] text-lead leading-snug text-muted">
            Things I&apos;ve built, from apps to marketing work.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/experience" className={secondaryBtn}>
            See my experience
          </Link>
        </div>
      </header>

      {/* Builds */}
      <motion.section aria-labelledby="builds-head" className={cn(panel, "mt-6")} {...reveal}>
        <h2 id="builds-head" className={`${sectionHead} mb-6`}>Builds</h2>
        <BuildsShowcase />
      </motion.section>

      {/* Music, only once a track is filled in */}
      {tracks.length > 0 && (
        <motion.section aria-labelledby="music-head" className={cn(panel, "mt-6")} {...reveal}>
          <h2 id="music-head" className={`${sectionHead} mb-6`}>Music</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {tracks.map((project, i) => (
              <ProjectCard key={project.title} project={project} i={i} />
            ))}
          </div>
        </motion.section>
      )}

      {/* Closing */}
      <motion.section aria-labelledby="talk-head" className={cn(panel, "mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between")} {...reveal}>
        <div>
          <h2 id="talk-head" className="text-title font-semibold leading-snug text-ink">Want to build something together?</h2>
          <p className="mt-2 text-muted">Email me or head to the contact page.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${content.email}`} className={primaryBtn}>
            {emailIcon}
            Email
          </a>
          <Link href="/contact" className={secondaryBtn}>
            {chatIcon}
            Contact page
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
