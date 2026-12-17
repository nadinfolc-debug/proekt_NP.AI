import portrait from "../../assets/about/portrait.webp";
import { aboutCopy } from "../../data/site";
import { asset } from "../../lib/asset";
import { useSectionId } from "../../lib/useSectionId";
import { ScrollReveal } from "../ScrollReveal";
import { SectionBackdrop } from "../SectionBackdrop";
import './liquid-about.css';
import { scrollToSection } from '../../lib/scroll';
import { contactChannels } from '../../data/contacts';
import { useRef } from 'react';
import { useAboutLiquidTouch } from './useAboutLiquidTouch';
import { useAboutLiquidReveal } from './useAboutLiquidReveal';

export function AboutSection() {
  const sectionId = useSectionId("about");
  const section = useRef<HTMLElement>(null);
  useAboutLiquidTouch(section);
  useAboutLiquidReveal(section);

  return (
    <section
      ref={section}
      className="section about flow-panel flow-about"
      id={sectionId}
      aria-labelledby="about-section-title"
    >
      <SectionBackdrop />
      <img className="about-pearl-background" src={asset('media/liquid-about/background.png')} alt="" width={1672} height={941} loading="lazy" decoding="async"/>
      <figure className="about-chair-portrait">
        <img src={asset('media/liquid-about/portrait-chair.png')} alt="Надежда Приколота в серебристом кресле" width={1198} height={1313} loading="lazy" decoding="async"/>
      </figure>
      <div className="about-desktop-bio">
        <div className="about-bio-copy">
        <h3>Надежда</h3>
        <p className="about-bio-subtitle">AI-контент и цифровые решения</p>
        <div className="about-bio-text">
          <p>С мая 2024 года я работаю с искусственным интеллектом, объединяя творчество, дизайн и современные технологии.</p>
          <p>За это время я создала более тысячи видеороликов и множество уникальных изображений. Сегодня расширяю направления своей деятельности, создавая сайты, приложения и интерактивные цифровые решения.</p>
          <p>К каждому проекту подхожу индивидуально, внимательно отношусь к деталям и особенностям бизнеса.</p>
          <p className="about-bio-final">Для меня искусственный интеллект — не просто инструмент, а возможность воплощать идеи, которые ещё вчера казались невозможными.</p>
        </div>
        </div>
        <ul className="about-bio-stats">
          <li><strong>2024</strong><span>В сфере AI с мая</span></li>
          <li><strong>1000+</strong><span>Созданных видеороликов</span></li>
          <li><strong>∞</strong><span>Созданных изображений</span></li>
        </ul>
        <div className="about-bio-actions">
          <button type="button" className="hero-cta about-bio-discuss" onClick={()=>scrollToSection('discuss')}>Обсудить проект <span className="hero-cta-arrow" aria-hidden="true">↗</span></button>
          {contactChannels.filter(channel=>channel.label==='Telegram'||channel.label==='VK'||channel.label==='ВКонтакте').map(channel=><a key={channel.label} className="hero-channel" href={channel.href} target="_blank" rel="noopener noreferrer">{channel.label==='ВКонтакте'?'VK':channel.label}</a>)}
        </div>
      </div>

      <div className="container about-container">
        <ScrollReveal delay={30}>
          <h2 id="about-section-title" className="about-section-title">
            {aboutCopy.sectionTitle}
          </h2>
        </ScrollReveal>

        <div className="about-stage">
          <div className="about-main">
            <ScrollReveal className="about-copy" stagger={90} delay={50}>
              <h3 id="about-title" className="about-title">
                {aboutCopy.title}
              </h3>
              {aboutCopy.lead ? <p className="about-lead">{aboutCopy.lead}</p> : null}
              {aboutCopy.paragraphs.map((paragraph) => (
                <p className="about-text" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </ScrollReveal>

            <ScrollReveal className="about-accents-wrap" delay={180}>
              <ul className="about-accents">
                {aboutCopy.accents.map((item) => (
                  <li key={item.label}>
                    <span className="about-accent-icon-wrap">
                      <img
                        className="about-accent-icon"
                        src={asset(item.icon)}
                        alt={item.iconAlt}
                        width={96}
                        height={96}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <div className="about-accent-copy">
                      <span className="about-accent-label">{item.label}</span>
                      <span className="about-accent-note">{item.note}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          <div className="about-visual">
            <ScrollReveal as="figure" className="about-figure" delay={140}>
              <img
                className="about-cutout"
                src={portrait}
                alt={aboutCopy.imageAlt}
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
              />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
