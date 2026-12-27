/**
 * Flip cards. A card shows its back while the mouse is over it (`hovering`) or
 * after it has been opened by click, tap or keyboard (`pinned`). The side that
 * is facing away is made inert, so it cannot be focused or clicked.
 */

/** Short wait so that sweeping the mouse across the row does not flip cards. */
const HOVER_DELAY = 120;

function setUp(card: HTMLElement) {
  const front = card.querySelector<HTMLElement>('[data-flip-front]');
  const back = card.querySelector<HTMLElement>('[data-flip-back]');
  const open = card.querySelector<HTMLButtonElement>('[data-flip-open]');
  const close = card.querySelector<HTMLButtonElement>('[data-flip-close]');
  const heading = card.querySelector<HTMLElement>('[data-flip-heading]');
  if (!front || !back || !open || !close || !heading) return;

  let pinned = false;
  let hovering = false;
  let timer = 0;

  const render = () => {
    const flipped = pinned || hovering;
    card.toggleAttribute('data-flipped', flipped);
    front.inert = flipped;
    back.inert = !flipped;
    open.setAttribute('aria-expanded', String(flipped));
  };

  const reset = () => {
    clearTimeout(timer);
    pinned = hovering = false;
    render();
  };

  // A click with no pointer detail came from the keyboard: move focus with it.
  open.addEventListener('click', (event) => {
    clearTimeout(timer);
    pinned = true;
    render();
    if (event.detail === 0) heading.focus({ preventScroll: true });
  });

  close.addEventListener('click', (event) => {
    reset();
    if (event.detail === 0) open.focus({ preventScroll: true });
  });

  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !(pinned || hovering)) return;
    reset();
    open.focus({ preventScroll: true });
  });

  // Turn back once focus moves on to something outside the card.
  card.addEventListener('focusout', (event) => {
    const next = event.relatedTarget;
    if (next instanceof Node && !card.contains(next)) reset();
  });

  card.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    timer = window.setTimeout(() => {
      hovering = true;
      render();
    }, HOVER_DELAY);
  });

  card.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(timer);
    hovering = false;
    // Keep it open for someone who is using the keyboard inside it.
    if (!card.querySelector(':focus-visible')) pinned = false;
    render();
  });

  render();
}

export function initFlipCards() {
  document.querySelectorAll<HTMLElement>('[data-flip]').forEach(setUp);
}
