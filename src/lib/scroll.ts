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
    if (window.matchMedia('(max-width:1000px)').matches) {
      // One stable offset, even while the header is translated off screen.
      window.dispatchEvent(new Event('site:section-navigation'));
      const bar = document.querySelector<HTMLElement>('#site-header .header-bar');
      const height = bar?.offsetHeight ?? 60;
      window.scrollTo({top:window.scrollY + target.getBoundingClientRect().top - height,
        behavior:behavior ?? (prefersReducedMotion() ? 'auto' : 'smooth')});
      return true;
    }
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

