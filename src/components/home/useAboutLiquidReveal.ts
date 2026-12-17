import { useEffect, type RefObject } from 'react';
import { getGsap } from '../../lib/gsap';

export function useAboutLiquidReveal(section: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const { gsap } = getGsap();
    const media = gsap.matchMedia();
    media.add('(min-width:1001px) and (prefers-reduced-motion:no-preference)', () => {
      const portrait = root.querySelector('.about-chair-portrait');
      const copy = root.querySelectorAll('.about-bio-copy h3, .about-bio-subtitle, .about-bio-text p');
      const cards = root.querySelectorAll<HTMLElement>('.about-bio-stats li');
      const buttons = root.querySelectorAll('.about-bio-actions > *');
      const endShine = (event: AnimationEvent) => {
        if (event.animationName === 'about-touch-sheen') delete (event.currentTarget as HTMLElement).dataset.revealSheen;
      };
      cards.forEach(card => card.addEventListener('animationend', endShine));
      const timeline = gsap.timeline({scrollTrigger:{trigger:root,start:'top 88%',end:'top 20%',scrub:.4,invalidateOnRefresh:true}});
      timeline.fromTo(portrait, {'--portrait-reveal':0}, {'--portrait-reveal':1,duration:.45,ease:'power2.out'}, 0)
        .fromTo(root, {'--pearl-reveal':0}, {'--pearl-reveal':1,duration:.45,ease:'power2.out'}, 0)
        .fromTo(copy, {opacity:0,y:8}, {opacity:1,y:0,duration:.3,stagger:.035,ease:'power2.out'}, .1);
      cards.forEach((card,index) => {
        timeline.fromTo(card, {'--reveal-alpha':0,'--reveal-lift':'12px'}, {
          '--reveal-alpha':1,'--reveal-lift':'0px',duration:.24,ease:'power2.out',
          onComplete:()=>{card.dataset.revealSheen='true';},
          onReverseComplete:()=>{delete card.dataset.revealSheen;}
        }, .3+index*.065);
      });
      timeline.fromTo(buttons, {opacity:0,y:6}, {opacity:1,y:0,duration:.24,stagger:.03,ease:'power2.out'}, .48);
      return () => cards.forEach(card => { card.removeEventListener('animationend',endShine); delete card.dataset.revealSheen; });
    });
    return () => media.revert();
  }, [section]);
}
