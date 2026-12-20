export type ScrollState = {
  scrollTo?: string;
};

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(id: string, behavior?: ScrollBehavior) {
  const run = () => {
    const target = document.getElementById(id);
    if (!target) return false;
    // About has its own full-viewport composition. Use one measured header
    // offset rather than combining scroll-padding and legacy scroll margins.
    if (id === 'about' && window.matchMedia('(min-width:1001px)').matches) {
      const headerBottom = document.getElementById('site-header')?.getBoundingClientRect().bottom ?? 0;
      window.scrollTo({
        top: window.scrollY + target.getBoundingClientRect().top - headerBottom,
        behavior: behavior ?? (prefersReducedMotion() ? 'auto' : 'smooth'),
      });
      return true;
    }
    target.scrollIntoView({
      behavior: behavior ?? (prefersReducedMotion() ? "auto" : "smooth"),
    });
    return true;
  };

  if (run()) return true;
  // Section ids are deferred on first paint — retry shortly.
  window.setTimeout(run, 30);
  window.setTimeout(run, 120);
  return false;
}
