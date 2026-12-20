import { useEffect, type ReactNode } from "react";
import { getGsap } from "../lib/gsap";

/**
 * Desktop backgrounds stay in document flow; only their foreground rises.
 * Mobile retains its existing sheet animation. Hero/help are not targeted.
 */
export function FlowRise({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap, ScrollTrigger } = getGsap();
    const panels = gsap.utils.toArray<HTMLElement>(
      ".flow-page .flow-about, .flow-page .flow-faq, .flow-page .flow-reviews, .flow-page .flow-cta",
    );

    const media = gsap.matchMedia();
    media.add({ desktop: '(min-width:1001px)', mobile: '(max-width:1000px)' }, (context) => {
    const desktop = Boolean(context.conditions?.desktop);
    const tweens = panels.map((panel) => {
      const sticky = getComputedStyle(panel).position === "sticky";
      // Never translate/fade a desktop background: slot spacing cannot cancel transforms.
      const target = desktop || sticky
        ? panel.querySelector<HTMLElement>(":scope > .container, :scope > .about-container") || panel
        : panel;
      if (desktop && target === panel) return null;

      return gsap.fromTo(
        target,
        { y: desktop ? 0 : sticky ? 36 : 88, opacity: sticky ? 1 : 0.92 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "top bottom",
            end: "top 42%",
            scrub: 0.75,
          },
        },
      );
    });

    return () => {
      tweens.forEach((tween) => {
        if (!tween) return;
        tween.scrollTrigger?.kill();
        tween.kill();
      });
      ScrollTrigger.refresh();
    };
    });
    return () => media.revert();
  }, []);

  return children;
}
