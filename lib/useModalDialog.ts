import { useEffect, useRef } from "react";

/**
 * Opens a <dialog> as a true modal while it is mounted: the browser keeps focus inside it,
 * makes the page behind it inert and draws it above everything. Focus returns to where it was on unmount.
 */
export function useModalDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      dialog?.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  return ref;
}
