/** Header behaviour: scrolled state, mobile menu and active-section highlight. */
import { lockScroll } from './smooth-scroll';

export function initNavigation() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
  if (!header || !menu || !button) return;

  const links = [...menu.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  const mobile = matchMedia('(max-width: 47.99rem)');

  // Background appears once the page is scrolled.
  const onScroll = () => header.toggleAttribute('data-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Mobile menu -------------------------------------------------------
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';

  const setOpen = (open: boolean) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.toggleAttribute('data-open', open);
    header.toggleAttribute('data-menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    lockScroll(open);
    // Stop focus and screen readers reaching the page behind the menu.
    document.querySelectorAll<HTMLElement>('main, footer').forEach((el) => {
      el.inert = open;
    });
  };

  button.addEventListener('click', () => {
    const open = !isOpen();
    setOpen(open);
    if (open) links[0]?.focus({ preventScroll: true });
  });
  links.forEach((link) => link.addEventListener('click', () => setOpen(false)));
  header.querySelector('.logo')?.addEventListener('click', () => setOpen(false));
  mobile.addEventListener('change', () => setOpen(false));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  // --- Active section ----------------------------------------------------
  // Every page section is watched. One without a nav link clears the highlight
  // rather than leaving the previous link marked.
  const sections = document.querySelectorAll<HTMLElement>('main > section[id]');

  const setActive = (id: string) => {
    links.forEach((link) => {
      if (link.dataset.navLink === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    // A thin band across the middle of the screen decides the current section.
    { rootMargin: '-50% 0px -49% 0px' },
  );
  sections.forEach((section) => observer.observe(section));
}
