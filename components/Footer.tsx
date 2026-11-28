import Link from "next/link";
import { content, showProjects } from "@/config/content";
import { emailIcon, linkedinIcon } from "@/components/ui";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  ...(showProjects ? [{ label: "Projects", href: "/projects" }] : []),
  { label: "Contact", href: "/contact" },
];

const instagramIcon = (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const linkClass =
  "rounded-sm text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black";
const socialClass =
  "inline-flex items-center gap-2 rounded-xl border border-rule px-4 py-2.5 text-sm text-muted transition-colors duration-150 hover:border-green-500/50 hover:bg-accent-deep hover:text-ink active:bg-accent-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

/** The mast: the name set large, the pages and the ways to reach me beneath it. */
export default function Footer() {
  return (
    <footer className="border-t border-green-500/30 bg-black">
      <div className="mx-auto max-w-[90rem] px-6 pb-8 pt-16 sm:px-10 lg:px-16 lg:pt-20">
        <p
          className="min-w-0 text-[clamp(3rem,10vw,9rem)] italic leading-[0.95] text-accent-soft [overflow-wrap:break-word]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {content.name}
        </p>

        <div className="mt-10 grid gap-10 border-t border-rule pt-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <p className="max-w-sm text-muted lg:col-span-4">{content.degreeSummary}</p>

          <nav aria-label="Footer" className="lg:col-span-4">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <li>
              <a href={`mailto:${content.email}`} aria-label="Send me an email" className={socialClass}>
                {emailIcon}
                Email
              </a>
            </li>
            <li>
              <a href={content.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Connect on LinkedIn" className={socialClass}>
                {linkedinIcon}
                LinkedIn
              </a>
            </li>
            <li>
              <a href={content.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram" className={socialClass}>
                {instagramIcon}
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-14 flex flex-col gap-2 text-sm text-subtle sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {content.name}</p>
          <p>{content.location}</p>
        </div>
      </div>
    </footer>
  );
}
