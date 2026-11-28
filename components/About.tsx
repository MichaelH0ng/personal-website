"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "@/config/content";
import { cn } from "@/lib/utils";
import { cardSurface } from "@/components/GlassCard";
import { InterestsPanel } from "@/components/InterestsPanel";
import Masonry from "@/components/Masonry";
import PhotoLightbox from "@/components/PhotoLightbox";
import { chatIcon, emailIcon, linkedinIcon, primaryBtn, secondaryBtn } from "@/components/ui";

const GALLERY_DIR = "/About Me Page/gallery photos/";

const galleryItems = [
  { id: 1,  img: "/About Me Page/gallery photos/260527-APP-1078_w.jpg", height: 660, url: "/About Me Page/gallery photos/260527-APP-1078_w.jpg" },
  { id: 2,  img: "/About Me Page/gallery photos/DSC00197.jpeg",          height: 440, url: "/About Me Page/gallery photos/DSC00197.jpeg" },
  { id: 3,  img: "/About Me Page/gallery photos/DSCF3744 (1).jpeg",      height: 380, url: "/About Me Page/gallery photos/DSCF3744 (1).jpeg" },
  { id: 4,  img: "/About Me Page/gallery photos/IMG_0797.jpeg",          height: 440, url: "/About Me Page/gallery photos/IMG_0797.jpeg" },
  { id: 5,  img: "/About Me Page/gallery photos/IMG_1739.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_1739.jpeg" },
  { id: 6,  img: "/About Me Page/gallery photos/IMG_1940.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_1940.jpeg" },
  { id: 7,  img: "/About Me Page/gallery photos/IMG_2346.jpeg",          height: 680, url: "/About Me Page/gallery photos/IMG_2346.jpeg" },
  { id: 8,  img: "/About Me Page/gallery photos/IMG_2576.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_2576.jpeg" },
  { id: 9,  img: "/About Me Page/gallery photos/IMG_2750.jpeg",          height: 440, url: "/About Me Page/gallery photos/IMG_2750.jpeg" },
  { id: 10, img: "/About Me Page/gallery photos/IMG_2774.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_2774.jpeg" },
  { id: 11, img: "/About Me Page/gallery photos/IMG_3121.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_3121.jpeg" },
  { id: 12, img: "/About Me Page/gallery photos/IMG_3157.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_3157.jpeg" },
  { id: 13, img: "/About Me Page/gallery photos/IMG_3437.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_3437.jpeg" },
  { id: 14, img: "/About Me Page/gallery photos/IMG_3602.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_3602.jpeg" },
  { id: 15, img: "/About Me Page/gallery photos/IMG_5838.jpeg",          height: 440, url: "/About Me Page/gallery photos/IMG_5838.jpeg" },
  { id: 16, img: "/About Me Page/gallery photos/IMG_6331.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_6331.jpeg" },
  { id: 17, img: "/About Me Page/gallery photos/IMG_8239.jpeg",          height: 400, url: "/About Me Page/gallery photos/IMG_8239.jpeg" },
  { id: 18, img: "/About Me Page/gallery photos/IMG_9313.jpeg",          height: 380, url: "/About Me Page/gallery photos/IMG_9313.jpeg" },
  { id: 19, img: "/About Me Page/gallery photos/8364F554-66C9-4D2A-B6E0-0F1E362E8422.jpeg", height: 480, url: "/About Me Page/gallery photos/8364F554-66C9-4D2A-B6E0-0F1E362E8422.jpeg" },
  { id: 20, img: "/About Me Page/gallery photos/IMG_0567.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_0567.jpeg" },
  { id: 21, img: "/About Me Page/gallery photos/IMG_5417.jpeg",          height: 440, url: "/About Me Page/gallery photos/IMG_5417.jpeg" },
  { id: 22, img: "/About Me Page/gallery photos/IMG_6181_Original.jpeg", height: 600, url: "/About Me Page/gallery photos/IMG_6181_Original.jpeg" },
  { id: 23, img: "/About Me Page/gallery photos/IMG_6253_Original.jpeg", height: 440, url: "/About Me Page/gallery photos/IMG_6253_Original.jpeg" },
  { id: 24, img: "/About Me Page/gallery photos/IMG_7064.jpeg",          height: 600, url: "/About Me Page/gallery photos/IMG_7064.jpeg" },
  { id: 25, img: "/About Me Page/gallery photos/IMG_9202.jpeg",          height: 480, url: "/About Me Page/gallery photos/IMG_9202.jpeg" },
  { id: 26, img: "/About Me Page/gallery photos/_MG_6934.jpeg",          height: 600, url: "/About Me Page/gallery photos/_MG_6934.jpeg" },
];

const featured = content.about.featuredPhotos.map((f) => GALLERY_DIR + f);
const rest = galleryItems.filter((g) => !featured.includes(g.img));

/** Same surface and padding as the Experience page panels. */
const panel = cn(cardSurface, "px-6 py-10 sm:px-10 lg:px-14 lg:py-14");
const sectionHead = "text-section font-bold leading-[1.05] tracking-tight text-ink";

/** The one reveal each section gets: a short rise as it scrolls into view. */
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const;

function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {featured.map((src, i) => (
          <li key={src}>
            <button
              onClick={() => setLightbox(src)}
              aria-label={`Open photo ${i + 1} of ${galleryItems.length}`}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-xl border border-rule focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 260px, 50vw"
                className="object-cover transition-opacity duration-200 group-hover:opacity-85"
              />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence initial={false}>
        {showAll && (
          <motion.div
            id="gallery-rest"
            className="mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <Masonry items={rest} animateFrom="bottom" stagger={0.03} scaleOnHover={false} blurToFocus={false} />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setShowAll((v) => !v)}
        aria-expanded={showAll}
        aria-controls="gallery-rest"
        className={cn(secondaryBtn, "mt-8")}
      >
        {showAll ? "Show fewer photos" : `Show all ${galleryItems.length} photos`}
      </button>

      <PhotoLightbox src={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}

export default function About() {
  return (
    <div id="about" className="mx-auto max-w-[90rem] px-6 pb-24 pt-10 sm:px-10 lg:px-16 lg:pt-14">

      {/* Hero: who I am, the photo, and the facts at a glance */}
      <section aria-labelledby="about-head" className={cn(panel, "grid gap-10 lg:grid-cols-12 lg:gap-12")}>
        <div className="min-w-0 lg:col-span-7 lg:self-center">
          <h1 id="about-head" className="text-display-s font-bold leading-[1.02] tracking-tight text-ink [overflow-wrap:break-word]">
            About me
          </h1>
          <p className="mt-6 max-w-[60ch] text-lead leading-relaxed text-muted">{content.about.bio}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className={primaryBtn}>
              {chatIcon}
              Get in touch
            </Link>
            <Link href="/experience" className={secondaryBtn}>
              See my experience
            </Link>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-green-500/30 shadow-[var(--shadow-lift)]">
            <Image
              src="/about-photo.jpg"
              alt="Michael Hong smiling at a lake at sunset"
              fill
              priority
              sizes="(min-width: 1024px) 440px, 100vw"
              className="object-cover object-center"
            />
          </div>
          <dl className="mt-6 divide-y divide-rule border-y border-rule">
            {content.about.atAGlance.map((f) => (
              <div key={f.label} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-3 text-sm">
                <dt className="text-subtle">{f.label}</dt>
                <dd className="text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The quote, set big with no card */}
      <motion.figure className="mx-auto my-20 max-w-4xl border-l-2 border-accent pl-6 sm:pl-10 lg:my-28" {...reveal}>
        <blockquote className="font-[family-name:var(--font-playfair)] text-3xl italic leading-snug text-ink sm:text-4xl lg:text-5xl">
          &ldquo;Don&apos;t spend your time chasing butterflies, mend your garden and the butterflies will come.&rdquo;
        </blockquote>
      </motion.figure>

      {/* Interests */}
      <motion.section aria-labelledby="interests-head" className={panel} {...reveal}>
        <h2 id="interests-head" className={`${sectionHead} mb-8`}>Outside of class</h2>
        <InterestsPanel interests={content.interests} />
      </motion.section>

      {/* Gallery */}
      <motion.section aria-labelledby="gallery-head" className={cn(panel, "mt-6")} {...reveal}>
        <h2 id="gallery-head" className={`${sectionHead} mb-8`}>Off the clock</h2>
        <Gallery />
      </motion.section>

      {/* Closing */}
      <motion.section aria-labelledby="talk-head" className={cn(panel, "mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between")} {...reveal}>
        <div>
          <h2 id="talk-head" className="text-title font-semibold leading-snug text-ink">Want to talk?</h2>
          <p className="mt-2 text-muted">Email me, find me on LinkedIn, or send a message.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${content.email}`} className={primaryBtn}>
            {emailIcon}
            Email
          </a>
          <a href={content.linkedin} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
            {linkedinIcon}
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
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
