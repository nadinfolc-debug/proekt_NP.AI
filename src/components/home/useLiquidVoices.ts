import { useEffect, type RefObject } from 'react';
import { getGsap } from '../../lib/gsap';

export function useLiquidVoices(section: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const { gsap } = getGsap();
    const media = gsap.matchMedia();
    media.add('(min-width:1001px) and (prefers-reduced-motion:no-preference)', () => {
      gsap.fromTo(root.querySelectorAll('.review-card'), {filter:'blur(9px)'}, {
        filter:'blur(0px)', duration:1, stagger:.09, ease:'power3.out',
        scrollTrigger:{trigger:root.querySelector('.reviews-list'),start:'top 88%',once:true}
      });
    });
    media.add('(min-width:1001px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)', () => {
      const cleanups: Array<() => void> = [];
      root.querySelectorAll<HTMLElement>('.review-voice-surface').forEach(surface => {
        gsap.set(surface,{transformPerspective:1100});
        const settings = {duration:.7,ease:'power3.out'};
        const rx = gsap.quickTo(surface,'rotationX',settings);
        const ry = gsap.quickTo(surface,'rotationY',settings);
        const y = gsap.quickTo(surface,'y',settings);
        let bounds: DOMRect | null = null;
        const move = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse' || !bounds) return;
          const nx = Math.max(-1,Math.min(1,(event.clientX-bounds.left)/bounds.width*2-1));
          const ny = Math.max(-1,Math.min(1,(event.clientY-bounds.top)/bounds.height*2-1));
          rx(-ny*3); ry(nx*4);
        };
        const enter = (event: PointerEvent) => {
          if(event.pointerType !== 'mouse') return;
          bounds = surface.getBoundingClientRect();
          surface.dataset.voiceTouch='active'; y(-5); move(event);
        };
        const leave = () => { bounds=null; delete surface.dataset.voiceTouch; rx(0);ry(0);y(0); };
        surface.addEventListener('pointerenter',enter);
        surface.addEventListener('pointermove',move);
        surface.addEventListener('pointerleave',leave);
        surface.addEventListener('pointercancel',leave);
        cleanups.push(() => {
          surface.removeEventListener('pointerenter',enter);
          surface.removeEventListener('pointermove',move);
          surface.removeEventListener('pointerleave',leave);
          surface.removeEventListener('pointercancel',leave);
          delete surface.dataset.voiceTouch;
        });
      });
      return () => cleanups.forEach(cleanup=>cleanup());
    });
    return () => media.revert();
  },[section]);
}
