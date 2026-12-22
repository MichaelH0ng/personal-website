"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { content } from "@/config/content";
import { entrySlug } from "@/lib/slugs";

/** Looping 3D render of the things in content.builds, with the names as real text underneath. */
export default function BuildsShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  // null until the visitor presses the button, so reduced motion decides the default.
  const [choice, setChoice] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const wantsPlay = choice ?? !reduceMotion;

  // Only download and play the video while it is on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && wantsPlay) video.play().catch(() => setPlaying(false));
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [wantsPlay]);

  return (
    <div className="overflow-hidden rounded-xl border border-green-500/30">
        <div className="relative">
          <video
            ref={videoRef}
            className="block w-full aspect-[16/7] object-cover"
            src="/showcase/loop.mp4"
            poster="/showcase/poster.jpg"
            muted
            loop
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="3D animation of a music pad controller with a star, a calendar and a gelato cone"
          />
          <button
            type="button"
            onClick={() => {
              const video = videoRef.current;
              if (!video) return;
              const next = video.paused;
              setChoice(next);
              // Play right from the click: browsers that block autoplay only allow this.
              if (next) video.play().catch(() => setPlaying(false));
              else video.pause();
            }}
            className="absolute left-2 top-2 rounded-lg border border-green-500/40 bg-black/70 px-2.5 py-1 text-xs font-medium text-muted hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
          >
            {playing ? "Pause" : "Play"}
          </button>
        </div>

        <ul className="grid sm:grid-cols-3 border-t border-green-500/30 divide-y sm:divide-y-0 sm:divide-x divide-green-500/20">
          {content.builds.map((build) => (
            <li key={build.name} className="p-5">
              <h3 className="text-base font-semibold text-white">{build.name}</h3>
              <p className="mt-1 text-sm text-muted leading-relaxed">{build.blurb}</p>
              {build.experience && (
                <Link
                  href={`/experience/${entrySlug(build.experience.title, build.experience.company)}`}
                  className="mt-2 inline-block text-sm font-medium text-green-300 hover:text-green-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                >
                  View details<span className="sr-only"> about {build.name}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
    </div>
  );
}
