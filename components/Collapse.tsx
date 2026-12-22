"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/** How long a panel takes to open or fold shut. */
export const COLLAPSE_SECONDS = 0.32;

/** Accordion panel: grows open from 0 to its natural height and folds shut, fading as it goes. Instant under reduced motion. */
export default function Collapse({ open, id, children }: { open: boolean; id?: string; children: React.ReactNode }) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          key="panel"
          className="overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  height: { duration: COLLAPSE_SECONDS, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.2, ease: "easeOut" },
                }
          }
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
