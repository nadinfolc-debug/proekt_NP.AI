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
      const remaining: Array<{timeline: ReturnType<typeof gsap.timeline>; current: HTMLElement; previous: HTMLElement}> = [];
      const sections = ['.liquid-projects','.flow-about','.flow-faq','.flow-reviews','.flow-cta'];
      for (let index = 1; index < sections.length; index++) {
        const current = document.querySelector<HTMLElement>(sections[index]);
        const previous = document.querySelector<HTMLElement>(sections[index - 1]);
        if (!current || !previous) continue;
        current.classList.add('liquid-follow-transition');
        previous.classList.add('liquid-transition-out');
        const transition = gsap.timeline({scrollTrigger:{trigger:current,start:'top bottom',
          end:()=>`top ${document.getElementById('site-header')?.getBoundingClientRect().height ?? 52}px`,
          scrub:.35,invalidateOnRefresh:true}});
        transition.fromTo(current,{'--follow-edge':'100%','--follow-haze':0,'--follow-content':0},
          {'--follow-edge':'0%',duration:1,ease:'none'},0)
          .to(current,{'--follow-haze':.22,duration:.45,ease:'sine.inOut'},0)
          .to(current,{'--follow-haze':0,duration:.55,ease:'sine.inOut'},.45)
          .to(current,{'--follow-content':1,duration:.45,ease:'sine.inOut'},.55)
          .fromTo(previous,{'--follow-exit':1},{'--follow-exit':0,duration:.35,ease:'sine.inOut'},0);
        remaining.push({timeline:transition,current,previous});
      }
      return () => {
        remaining.forEach(({timeline:transition,current,previous})=>{
          transition.scrollTrigger?.kill();transition.kill();
          current.classList.remove('liquid-follow-transition');previous.classList.remove('liquid-transition-out');
          ['--follow-edge','--follow-haze','--follow-content'].forEach(key=>current.style.removeProperty(key));
          previous.style.removeProperty('--follow-exit');
        });
        timeline.scrollTrigger?.kill();timeline.kill();next?.scrollTrigger?.kill();next?.kill();
        ['--blend-edge','--blend-haze','--blend-content','--services-exit'].forEach(key=>services.style.removeProperty(key));
        ['--projects-edge','--projects-haze','--projects-content','--projects-scale'].forEach(key=>projects?.style.removeProperty(key));
      };
    });
    return () => media.revert();
  }, []);
}
