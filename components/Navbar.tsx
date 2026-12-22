"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { showProjects } from "@/config/content";
import { useModalDialog } from "@/lib/useModalDialog";

const allNavLinks = [
  {
    label: "Home",
    href: "/",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 22V12h6v10" />
      </svg>
    ),
  },
  {
    label: "About",
    href: "/about",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    label: "Experience",
    href: "/experience",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Projects",
    href: "/projects",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
  },
  {
    label: "Contact",
    href: "/contact",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const navLinks = allNavLinks.filter((l) => showProjects || l.href !== "/projects");

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-black shadow-sm"
      >
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400 to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: scrolled ? 1 : 0, opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ originX: 0.5 }}
        />
        <nav className="max-w-[90rem] mx-auto px-6 sm:px-10 lg:px-16 h-16 flex items-center justify-between">
          <Link
            href="/"
            aria-label="Michael Hong, home"
            className="text-lg font-bold tracking-tight text-green-400 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            MH
          </Link>

          {/* Desktop */}
          <ul className="hidden md:flex gap-8">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <motion.li
                  key={link.href}
                  className="relative"
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1.5 text-sm font-medium transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                      active ? "text-green-400" : "text-white hover:text-gray-200"
                    }`}
                  >
                    <motion.span
                      className={active ? "text-green-400" : "text-white"} aria-hidden="true"
                      variants={{
                        rest: { y: 0, scale: 1, rotate: 0 },
                        hover: { y: -3, scale: 1.2, rotate: -5 },
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    >
                      {link.icon}
                    </motion.span>
                    {link.label}
                  </Link>
                  {/* Shared layoutId: the active underline slides over from the previous page's link. */}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-green-400 to-green-300"
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <motion.span
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-green-400 to-green-300"
                    variants={{
                      rest: { scaleX: 0, opacity: 0 },
                      hover: { scaleX: 1, opacity: 1 },
                    }}
                    style={{ originX: 0.5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                </motion.li>
              );
            })}
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden -mr-2 p-2 text-white rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {menuOpen && (
          <MobileMenu pathname={pathname} onClose={closeMenu} />
        )}
      </AnimatePresence>
    </>
  );
}

/** The phone menu: a modal dialog, so focus stays inside it and Escape closes it. */
function MobileMenu({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const ref = useModalDialog();

  useEffect(() => {
    // The lock has to go on <html>: it has its own overflow rule, so one on <body> is ignored.
    const root = document.documentElement;
    root.style.overflow = "hidden";
    // The menu is phone only, so close it if the window grows to the desktop layout.
    const desktop = window.matchMedia("(min-width: 48rem)");
    desktop.addEventListener("change", onClose);
    return () => {
      root.style.overflow = "";
      desktop.removeEventListener("change", onClose);
    };
  }, [onClose]);

  return (
    <motion.dialog
      ref={ref}
      aria-label="Site menu"
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-transparent backdrop:bg-transparent"
      initial="closed"
      animate="open"
      exit="closed"
      onCancel={(e) => {
        // Escape: slide the menu out instead of vanishing.
        e.preventDefault();
        onClose();
      }}
    >
      <motion.div
        className="absolute inset-0 bg-black/50"
        variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      />
      <motion.div
        className="absolute top-0 right-0 bottom-0 w-72 bg-black shadow-2xl flex flex-col"
        variants={{ closed: { x: "100%" }, open: { x: 0 } }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-gray-800">
          <span className="text-lg font-bold text-green-400">
            MH
          </span>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-gray-300 hover:text-white transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <ul className="flex flex-col gap-1 px-4 pt-6">
          {navLinks.map((link, i) => {
            const active = isActive(pathname, link.href);
            return (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.25, ease: "easeOut" }}
              >
                <motion.div className="relative" initial="rest" whileHover="hover" animate="rest">
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 ${
                      active ? "bg-green-500/10 text-green-400" : "text-gray-300 hover:text-white"
                    }`}
                  >
                    <motion.span
                      className={active ? "text-green-400" : "text-gray-400"} aria-hidden="true"
                      variants={{
                        rest: { y: 0, scale: 1, rotate: 0 },
                        hover: { y: -3, scale: 1.2, rotate: -5 },
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    >
                      {link.icon}
                    </motion.span>
                    {link.label}
                    {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-green-400" />}
                  </Link>
                  <motion.span
                    className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-green-400 to-green-300"
                    variants={{ rest: { scaleX: 0, opacity: 0 }, hover: { scaleX: 1, opacity: 1 } }}
                    style={{ originX: 0.5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                  {active && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-green-400 to-green-300" />
                  )}
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </motion.div>
    </motion.dialog>
  );
}
