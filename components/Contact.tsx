"use client";

import { motion } from "framer-motion";
import { content } from "@/config/content";
import { cn } from "@/lib/utils";
import { cardSurface } from "@/components/GlassCard";
import { emailIcon, linkedinIcon, primaryBtn, secondaryBtn } from "@/components/ui";

const icons = {
  email: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  instagram: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
};

function handleFromUrl(url: string) {
  return url.replace(/\/+$/, "").split("/").pop() ?? url;
}

const contactLinks = [
  { label: "Email", value: content.email, href: `mailto:${content.email}`, icon: icons.email, external: false },
  { label: "LinkedIn", value: handleFromUrl(content.linkedin), href: content.linkedin, icon: icons.linkedin, external: true },
  { label: "Instagram", value: handleFromUrl(content.instagram), href: content.instagram, icon: icons.instagram, external: true },
];

/** Same surface and padding as the About and Experience panels. */
const panel = cn(cardSurface, "px-6 py-10 sm:px-10 lg:px-14 lg:py-14");
const sectionHead = "text-section font-bold leading-[1.05] tracking-tight text-ink";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const;

const talkAbout = ["Collaborations & projects", "Networking & coffee chats", "Food recommendations!"];

export default function Contact() {
  return (
    <div id="contact" className="mx-auto max-w-[90rem] px-6 pb-24 pt-10 sm:px-10 lg:px-16 lg:pt-14">

      {/* Hero: the head, one line, the two fastest ways to reach me */}
      <header className={cn(panel, "grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]")}>
        <div>
          <h1 className="text-display font-bold leading-[1] tracking-tight text-ink [overflow-wrap:break-word]">
            Let&apos;s connect
          </h1>
          <p className="mt-5 max-w-[48ch] text-lead leading-snug text-muted">
            I&apos;m always open to new opportunities, collaborations, and conversations. Feel free to reach out!
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${content.email}`} className={primaryBtn}>
            {emailIcon}
            Email me
          </a>
          <a href={content.linkedin} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
            {linkedinIcon}
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </header>

      {/* Every way to reach me, beside what I'm happy to talk about */}
      <motion.section aria-labelledby="reach-head" className={cn(panel, "mt-6 grid gap-12 lg:grid-cols-12 lg:gap-8")} {...reveal}>
        <div className="min-w-0 lg:col-span-7">
          <h2 id="reach-head" className={`${sectionHead} mb-8`}>Find me here</h2>
          <ul className="divide-y divide-rule border-y border-rule">
            {contactLinks.map((link) => (
              // The whole row is clickable via the link's stretched ::after.
              <li
                key={link.label}
                className="group relative flex items-center gap-4 rounded-xl px-3 py-4 transition-colors duration-150 hover:bg-paper-3 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-inset has-[a:focus-visible]:ring-green-400"
              >
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-green-600 text-white">
                  {link.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-green-300">{link.label}</p>
                  <a
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block text-sm font-semibold text-ink sm:text-base [overflow-wrap:anywhere] focus-visible:outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']"
                  >
                    <span className="sr-only">{link.label}: </span>
                    {/* Let a long email wrap after the @ instead of mid-word. */}
                    {link.value.includes("@") ? (
                      <>
                        {link.value.split("@")[0]}@<wbr />
                        {link.value.split("@")[1]}
                      </>
                    ) : (
                      link.value
                    )}
                    {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </div>
                <svg className="h-5 w-5 flex-shrink-0 text-muted transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-green-300 motion-reduce:transition-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-8">
          <p className="text-title font-semibold leading-snug text-ink">Happy to talk about</p>
          <ul className="mt-6 space-y-3">
            {talkAbout.map((item) => (
              <li key={item} className="flex items-center gap-3 text-muted">
                <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </motion.section>
    </div>
  );
}
