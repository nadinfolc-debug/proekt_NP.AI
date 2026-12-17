import { useEffect, type RefObject } from 'react';
import { getGsap } from '../../lib/gsap';

/** Pointer-only enhancement of the existing desktop portrait and experience glass. */
export function useAboutLiquidTouch(section: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const { gsap } = getGsap();
    const media = gsap.matchMedia();
    media.add('(min-width:1001px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)', () => {
      const cleanups: Array<() => void> = [];
      root.querySelectorAll<HTMLElement>('.about-bio-stats li, .about-chair-portrait').forEach(surface => {
        const portrait = surface.classList.contains('about-chair-portrait');
        const target = portrait ? surface.querySelector('img')! : surface;
        const settings = { duration: .75, ease: 'power3.out' };
        gsap.set(target, { transformPerspective: portrait ? 1400 : 900, transformOrigin: portrait ? '50% 85%' : '50% 50%' });
        const x = gsap.quickTo(target, 'x', settings);
        const y = gsap.quickTo(target, 'y', settings);
        const rx = gsap.quickTo(target, 'rotationX', settings);
        const ry = gsap.quickTo(target, 'rotationY', settings);
        const scaleX = gsap.quickTo(target, 'scaleX', settings);
        const scaleY = gsap.quickTo(target, 'scaleY', settings);
        const scale = (value: number) => { scaleX(value); scaleY(value); };
        let bounds: DOMRect | null = null;
        const move = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse' || !bounds) return;
          const nx = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
          const ny = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
          x(nx * (portrait ? 4 : 1.5));
          y(portrait ? ny * 3 : -5 + ny);
          rx(-ny * (portrait ? 1.2 : 4));
          ry(nx * (portrait ? 1.6 : 5));
        };
        const enter = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          bounds = surface.getBoundingClientRect();
          surface.dataset.liquidTouch = 'active';
          scale(portrait ? 1.012 : 1.025);
          move(event);
        };
        const leave = () => {
          bounds = null;
          delete surface.dataset.liquidTouch;
          x(0); y(0); rx(0); ry(0); scale(1);
        };
        surface.addEventListener('pointerenter', enter);
        surface.addEventListener('pointermove', move);
        surface.addEventListener('pointerleave', leave);
        surface.addEventListener('pointercancel', leave);
        cleanups.push(() => {
          surface.removeEventListener('pointerenter', enter);
          surface.removeEventListener('pointermove', move);
          surface.removeEventListener('pointerleave', leave);
          surface.removeEventListener('pointercancel', leave);
          delete surface.dataset.liquidTouch;
        });
      });
      return () => cleanups.forEach(cleanup => cleanup());
    });
    return () => media.revert();
  }, [section]);
}
