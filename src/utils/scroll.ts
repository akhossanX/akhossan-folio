/** Height of the sticky top status bar, in px. Used as scroll offset. */
export const TOP_BAR_OFFSET = 56;

/**
 * Smoothly scroll a section into view, accounting for the sticky top bar and
 * honoring the user's reduced-motion preference.
 */
export function scrollToSection(id: string, offset: number = TOP_BAR_OFFSET): void {
  const el = document.getElementById(id);
  if (!el) return;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
}
