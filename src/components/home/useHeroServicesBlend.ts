import { useEffect } from 'react';
import { getGsap } from '../../lib/gsap';
import './hero-services-blend.css';

export function useHeroServicesBlend() {
  useEffect(() => {
    const services = document.querySelector<HTMLElement>('.liquid-services');
    if (!services) return;
    const { gsap } = getGsap();
    const media = gsap.matchMedia();
    media.add('(min-width:1001px) and (prefers-reduced-motion:no-preference)', () => {
      const timeline = gsap.timeline({scrollTrigger:{
        trigger:services, start:'top bottom',
        end:() => `top ${document.getElementById('site-header')?.getBoundingClientRect().height ?? 52}px`,
        scrub:.35, invalidateOnRefresh:true,
      }});
      timeline.fromTo(services, {'--blend-edge':'100%', '--blend-haze':0},
        {'--blend-edge':'0%', '--blend-haze':0, duration:1, ease:'none'},0);
      timeline.to(services, {'--blend-haze':.22,duration:.45,ease:'sine.inOut'},0)
        .to(services, {'--blend-haze':0,duration:.55,ease:'sine.inOut'},.45);
      timeline.fromTo(services, {'--blend-content':0}, {'--blend-content':1,duration:.45,ease:'sine.inOut'},.45);
      return () => {timeline.scrollTrigger?.kill();timeline.kill();services.style.removeProperty('--blend-edge');services.style.removeProperty('--blend-haze');services.style.removeProperty('--blend-content');};
    });
    return () => media.revert();
  }, []);
}
