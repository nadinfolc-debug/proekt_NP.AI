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
      const projects = document.querySelector<HTMLElement>('.liquid-projects');
      const next = projects ? gsap.timeline({scrollTrigger:{
        trigger:projects,start:'top bottom',
        end:() => `top ${document.getElementById('site-header')?.getBoundingClientRect().height ?? 52}px`,
        scrub:.35,invalidateOnRefresh:true,
      }}) : null;
      if (next && projects) {
        next.fromTo(projects, {'--projects-edge':'100%','--projects-haze':0,'--projects-content':0,'--projects-scale':.97},
          {'--projects-edge':'0%',duration:1,ease:'none'},0)
          .to(projects,{'--projects-haze':.25,duration:.45,ease:'sine.inOut'},0)
          .to(projects,{'--projects-haze':0,duration:.55,ease:'sine.inOut'},.45)
          .to(projects,{'--projects-content':1,'--projects-scale':1,duration:.45,ease:'sine.inOut'},.55)
          .fromTo(services,{'--services-exit':1},{'--services-exit':0,duration:.35,ease:'sine.inOut'},0);
      }
      return () => {
        timeline.scrollTrigger?.kill();timeline.kill();next?.scrollTrigger?.kill();next?.kill();
        ['--blend-edge','--blend-haze','--blend-content','--services-exit'].forEach(key=>services.style.removeProperty(key));
        ['--projects-edge','--projects-haze','--projects-content','--projects-scale'].forEach(key=>projects?.style.removeProperty(key));
      };
    });
    return () => media.revert();
  }, []);
}
