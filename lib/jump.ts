import type Lenis from "lenis";
import { prefersStill } from "@/lib/stage";

type JumpDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

let lenis: Lenis | null = null;
let jumps = 0;

/** Lets jumps work with the eased wheel scrolling on computers. */
export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/**
 * Goes to a section and opens it with that section's own animation. The animations are in globals.css under
 * "Section openings". Returns false if there is no such section.
 */
export function jumpTo(id: string) {
  const section = document.getElementById(id);
  if (!section) return false;

  const go = (instant: boolean) => {
    if (lenis) lenis.scrollTo(section, instant ? { immediate: true, force: true } : { duration: 1.2 });
    else section.scrollIntoView({ behavior: instant ? "instant" : "smooth" });
    // Keyboard users carry on from the section, as with a normal link.
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  };

  history.pushState(null, "", `#${id}`);
  const doc = document as JumpDocument;
  const root = document.documentElement;
  if (prefersStill()) go(true);
  else if (!doc.startViewTransition) go(false);
  else {
    const jump = ++jumps;
    root.dataset.opening = id;
    const transition = doc.startViewTransition(() => go(true));
    // A second tap skips the first animation, which rejects `ready`. The jump itself still happens.
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      if (jump === jumps) delete root.dataset.opening;
    });
  }
  return true;
}
