/**
 * Custom cursor. Only used with a mouse or trackpad; touch, pen, reduced motion
 * and forced-colour modes keep the native cursor. The native cursor is hidden
 * only once the replacement is on screen, so there is never no cursor at all.
 */
const INTERACTIVE =
  'a[href], button, summary, label, select, [role="button"], input:is([type="button"], [type="submit"], [type="checkbox"], [type="radio"])';
const TEXT_ENTRY =
  'textarea, [contenteditable="true"], input:not([type="button"], [type="submit"], [type="checkbox"], [type="radio"])';

/** How quickly the ring catches up: higher is tighter. */
const FOLLOW_RATE = 16;

export function initCursor(cursor: HTMLElement) {
  const ring = cursor.querySelector<HTMLElement>('[data-cursor-ring]');
  const dot = cursor.querySelector<HTMLElement>('[data-cursor-dot]');
  if (!ring || !dot) return;

  const root = document.documentElement;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const forcedColors = matchMedia('(forced-colors: active)');
  const allowed = () => finePointer.matches && !reducedMotion.matches && !forcedColors.matches;

  let x = 0;
  let y = 0;
  let ringX = 0;
  let ringY = 0;
  let frame = 0;
  let lastFrame = 0;
  let visible = false;

  const place = (element: HTMLElement, left: number, top: number) => {
    element.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  };

  // Runs only while the ring is still catching up.
  function follow(now: number) {
    const delta = Math.min((now - (lastFrame || now - 16)) / 1000, 0.05);
    lastFrame = now;
    const ease = 1 - Math.exp(-delta * FOLLOW_RATE);
    ringX += (x - ringX) * ease;
    ringY += (y - ringY) * ease;

    if (Math.abs(x - ringX) + Math.abs(y - ringY) < 0.1) {
      ringX = x;
      ringY = y;
      frame = lastFrame = 0;
    } else {
      frame = requestAnimationFrame(follow);
    }
    place(ring!, ringX, ringY);
  }

  function setTarget(target: EventTarget | null) {
    if (!(target instanceof Element)) return;
    cursor.toggleAttribute('data-hover', target.closest(INTERACTIVE) !== null);
    cursor.toggleAttribute('data-text', target.closest(TEXT_ENTRY) !== null);
  }

  function hide() {
    if (!visible) return;
    visible = false;
    cancelAnimationFrame(frame);
    frame = lastFrame = 0;
    root.classList.remove('has-custom-cursor');
    cursor.removeAttribute('data-down');
  }

  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' || !allowed()) return hide();
      x = event.clientX;
      y = event.clientY;
      place(dot, x, y);
      setTarget(event.target);

      if (!visible) {
        // Start where the pointer is instead of sweeping in from elsewhere.
        visible = true;
        ringX = x;
        ringY = y;
        place(ring, x, y);
        root.classList.add('has-custom-cursor');
      } else if (!frame) {
        frame = requestAnimationFrame(follow);
      }
    },
    { passive: true },
  );

  // Also covers content moving under a still pointer, e.g. while scrolling.
  document.addEventListener('pointerover', (event) => setTarget(event.target));
  window.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') return hide();
    cursor.setAttribute('data-down', '');
  });
  window.addEventListener('pointerup', () => cursor.removeAttribute('data-down'));

  // Pointer left the page, or another window or tab took over.
  root.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);

  [finePointer, reducedMotion, forcedColors].forEach((query) =>
    query.addEventListener('change', () => {
      if (!allowed()) hide();
    }),
  );
}
