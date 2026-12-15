let lockCount = 0;
let savedOverflow: string | null = null;

/**
 * Reference-counted `document.body` scroll lock so nested overlays
 * (e.g. a Drawer or Modal opening an AlertDialog) never leave the page
 * stuck at `overflow: hidden` when closed in any order.
 */
export function lockBodyScroll(): () => void {
  if (typeof document === "undefined") {
    return () => {};
  }

  if (lockCount === 0) {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  lockCount += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      document.body.style.overflow = savedOverflow ?? "";
      savedOverflow = null;
    }
  };
}
