/**
 * Smooth scrolling with Lenis. It smooths the mouse wheel and trackpad and
 * animates jumps to anchors; touch screens and the keyboard keep the browser's
 * own scrolling. Not started at all for people who prefer reduced motion.
 *
 * Anchor jumps respect `scroll-padding-top`, so they clear the fixed header.
 */
import Lenis from 'lenis';

/** Length of an animated jump to an anchor, in seconds. */
const JUMP_DURATION = 1.2;
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

let lenis: Lenis | undefined;
let locked = false;

export function initSmoothScroll() {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const apply = () => {
    lenis?.destroy();
    lenis = undefined;
    if (reducedMotion.matches) return;

    lenis = new Lenis({
      autoRaf: true,
      anchors: { duration: JUMP_DURATION, easing: easeOutCubic },
      // Wide tables and the mobile menu scroll on their own.
      allowNestedScroll: true,
      // Drop any momentum when leaving for another page.
      stopInertiaOnNavigate: true,
    });
    if (locked) lenis.stop();
  };

  reducedMotion.addEventListener('change', apply);
  apply();
}

/** Holds the page still while something covers it, such as the mobile menu. */
export function lockScroll(lock: boolean) {
  locked = lock;
  if (lock) lenis?.stop();
  else lenis?.start();
}
