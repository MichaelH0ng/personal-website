"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useModalDialog } from "@/lib/useModalDialog";

/** A full-screen view of one photo. Closes on the button, a click outside the photo, or Escape. */
export default function PhotoLightbox({ src, onClose }: { src: string | null; onClose: () => void }) {
  return <AnimatePresence>{src && <Lightbox src={src} onClose={onClose} />}</AnimatePresence>;
}

function Lightbox({ src, onClose }: { src: string; onClose: () => void }) {
  const ref = useModalDialog();

  return (
    <motion.dialog
      ref={ref}
      aria-label="Photo"
      className="fixed inset-0 m-0 flex h-full max-h-none w-full max-w-none items-center justify-center bg-black/90 p-4 backdrop-blur-sm backdrop:bg-transparent"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      onCancel={(e) => {
        // Escape: run the closing animation instead of vanishing.
        e.preventDefault();
        onClose();
      }}
    >
      <button
        className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
        onClick={onClose}
        aria-label="Close"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <motion.img
        src={src}
        alt="Enlarged photo from the gallery"
        className="max-w-full max-h-[90vh] rounded-xl object-contain shadow-2xl"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      />
    </motion.dialog>
  );
}
