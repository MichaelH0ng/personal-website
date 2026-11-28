"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { content } from "@/config/content";
import { InterestsPanel } from "@/components/InterestsPanel";
import Masonry from "@/components/Masonry";
import GlassCard, { cardSurface } from "@/components/GlassCard";
import { cn } from "@/lib/utils";
import SectionHeading from "@/components/SectionHeading";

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


const quickFacts = [
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    text: "Dublin, CA (San Francisco Bay Area)",
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    text: "Cal Poly SLO, Business Administration + Music Minor",
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
    text: "Passionate about music technology",
  },
];

function TiltPhoto({ reduceMotion }: { reduceMotion: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div style={{ perspective: "1000px" }} className="min-h-[280px] rounded-2xl">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-green-500/30 shadow-[var(--shadow-lift)]"
      >
        <Image
          src="/about-photo.jpg"
          alt="Michael Hong smiling outdoors"
          fill
          sizes="(min-width: 1024px) 480px, 100vw"
          className="object-cover object-center"
        />
      </motion.div>
    </div>
  );
}

/** The one reveal each section gets: a short rise as it scrolls into view. */
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const;

const primaryButton =
  "mt-6 inline-flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 text-sm font-semibold text-accent-ink transition-[background-color,transform] duration-200 hover:bg-green-400 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export default function About() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section id="about" className="relative overflow-hidden py-20">
      <div id="about-content" className="relative mx-auto max-w-5xl px-6">

        <SectionHeading title="About me" as="h1" className="mb-12" />

        {/* Photo + bio */}
        <motion.div className="grid items-stretch gap-6 lg:grid-cols-2" {...reveal}>
          <div className="flex flex-col gap-4">
            <TiltPhoto reduceMotion={shouldReduceMotion} />

            <GlassCard className="flex-1 p-6">
              <h2 className="mb-4 text-sm font-semibold text-accent-soft">Highlights</h2>
              <ul className="flex list-disc flex-col gap-3 pl-5 text-sm text-muted marker:text-accent">
                {content.about.highlights.map((item, i) => (
                  <li key={i} className="pl-1">{item}</li>
                ))}
              </ul>
            </GlassCard>
          </div>

          <GlassCard className="flex h-full flex-col items-start p-7">
            <p className="text-lg leading-relaxed text-muted">{content.about.bio}</p>

            <ul className="mt-6 flex w-full flex-col gap-3 border-t border-rule pt-5">
              {quickFacts.map((fact, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <span className="flex-shrink-0 text-accent">{fact.icon}</span>
                  <span className="text-muted">{fact.text}</span>
                </li>
              ))}
            </ul>

            <Link href="/contact" className={primaryButton}>
              Get in touch
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </GlassCard>
        </motion.div>

        {/* Quote */}
        <motion.figure className={cn(cardSurface, "mt-20 px-6 py-10 text-center sm:px-12")} {...reveal}>
          <blockquote className="text-2xl font-light italic leading-relaxed text-ink md:text-3xl">
            &ldquo;Don&apos;t spend your time chasing butterflies, mend your garden and the butterflies will come.&rdquo;
          </blockquote>
        </motion.figure>

        {/* Interests */}
        <motion.div className="mt-20" {...reveal}>
          <SectionHeading title="My interests" className="mb-8" />
          <InterestsPanel interests={content.interests} />
        </motion.div>

        {/* Gallery */}
        <motion.div className="mt-20" {...reveal}>
          <SectionHeading title="Gallery" className="mb-6" />
          <Masonry
            items={galleryItems}
            animateFrom="random"
            stagger={0.045}
            scaleOnHover
            blurToFocus
          />
        </motion.div>

      </div>
    </section>
  );
}
