/**
 * Theme switching. The first theme is set by the inline script in BaseLayout;
 * this handles the toggle, persistence and live system changes.
 * Fires `themechange` on window so canvas drawings can re-read their colours.
 */
export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const root = document.documentElement;

const current = (): Theme => (root.dataset.theme === 'dark' ? 'dark' : 'light');

function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function syncLabels(buttons: NodeListOf<HTMLButtonElement>) {
  const next = current() === 'dark' ? 'light' : 'dark';
  buttons.forEach((button) => {
    button.setAttribute('aria-label', `Switch to ${next} theme`);
    button.title = `Switch to ${next} theme`;
  });
}

export function initThemeToggles() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const apply = (theme: Theme) => {
    root.dataset.theme = theme;
    syncLabels(buttons);
    window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const next: Theme = current() === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Private browsing: the choice just lasts for this visit.
      }

      // Cross-fade the whole page where the browser supports it.
      if (document.startViewTransition && !reducedMotion.matches) {
        document.startViewTransition(() => apply(next));
      } else {
        apply(next);
      }
    });
  });

  // Follow the operating system until the visitor picks a theme.
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    if (!savedTheme()) apply(event.matches ? 'dark' : 'light');
  });

  // Keep other open tabs in step.
  window.addEventListener('storage', (event) => {
    const theme = event.key === STORAGE_KEY ? savedTheme() : null;
    if (theme) apply(theme);
  });

  // A page restored by Back/Forward may predate a theme change made elsewhere.
  window.addEventListener('pageshow', (event) => {
    const theme = event.persisted ? savedTheme() : null;
    if (theme) apply(theme);
  });

  syncLabels(buttons);
}
