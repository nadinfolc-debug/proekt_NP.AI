import { t, useLanguage } from '../../i18n/language';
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
    useLanguage();
    const sectionId = useSectionId("about");
    const section = useRef<HTMLElement>(null);
    useAboutLiquidTouch(section);
    useAboutLiquidReveal(section);
    return (<section ref={section} className="section about flow-panel flow-about" id={sectionId} aria-labelledby="about-section-title">
      <SectionBackdrop />
      <img className="about-pearl-background" src={asset('media/liquid-about/background.png')} alt={t("")} width={1672} height={941} loading="lazy" decoding="async"/>
      <figure className="about-chair-portrait">
        <img src={asset('media/liquid-about/portrait-chair.png')} alt={t("Надежда Приколота в серебристом кресле")} width={1198} height={1313} loading="lazy" decoding="async"/>
      </figure>
      <div className="about-desktop-bio">
        <div className="about-bio-copy">
        <h3>{t("\u041D\u0430\u0434\u0435\u0436\u0434\u0430")}</h3>
        <p className="about-bio-subtitle">{t("AI-\u043A\u043E\u043D\u0442\u0435\u043D\u0442 \u0438 \u0446\u0438\u0444\u0440\u043E\u0432\u044B\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u044F")}</p>
        <div className="about-bio-text">
          <p>{t("\u0421 \u043C\u0430\u044F 2024 \u0433\u043E\u0434\u0430 \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E \u0441 \u0438\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u043C \u0438\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u043E\u043C, \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u044F \u0442\u0432\u043E\u0440\u0447\u0435\u0441\u0442\u0432\u043E, \u0434\u0438\u0437\u0430\u0439\u043D \u0438 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0438.")}</p>
          <p>{t("\u0417\u0430 \u044D\u0442\u043E \u0432\u0440\u0435\u043C\u044F \u044F \u0441\u043E\u0437\u0434\u0430\u043B\u0430 \u0431\u043E\u043B\u0435\u0435 \u0442\u044B\u0441\u044F\u0447\u0438 \u0432\u0438\u0434\u0435\u043E\u0440\u043E\u043B\u0438\u043A\u043E\u0432 \u0438 \u043C\u043D\u043E\u0436\u0435\u0441\u0442\u0432\u043E \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439. \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0440\u0430\u0441\u0448\u0438\u0440\u044F\u044E \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0441\u0432\u043E\u0435\u0439 \u0434\u0435\u044F\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438, \u0441\u043E\u0437\u0434\u0430\u0432\u0430\u044F \u0441\u0430\u0439\u0442\u044B, \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0438 \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0446\u0438\u0444\u0440\u043E\u0432\u044B\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u044F.")}</p>
          <p>{t("\u041A \u043A\u0430\u0436\u0434\u043E\u043C\u0443 \u043F\u0440\u043E\u0435\u043A\u0442\u0443 \u043F\u043E\u0434\u0445\u043E\u0436\u0443 \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E, \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u043E\u0442\u043D\u043E\u0448\u0443\u0441\u044C \u043A \u0434\u0435\u0442\u0430\u043B\u044F\u043C \u0438 \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E\u0441\u0442\u044F\u043C \u0431\u0438\u0437\u043D\u0435\u0441\u0430.")}</p>
          <p className="about-bio-final">{t("\u0414\u043B\u044F \u043C\u0435\u043D\u044F \u0438\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0438\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442 \u2014 \u043D\u0435 \u043F\u0440\u043E\u0441\u0442\u043E \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442, \u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044C \u0432\u043E\u043F\u043B\u043E\u0449\u0430\u0442\u044C \u0438\u0434\u0435\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0435\u0449\u0451 \u0432\u0447\u0435\u0440\u0430 \u043A\u0430\u0437\u0430\u043B\u0438\u0441\u044C \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u044B\u043C\u0438.")}</p>
        </div>
        </div>
        <ul className="about-bio-stats">
          <li><strong>2024</strong><span>{t("\u0412 \u0441\u0444\u0435\u0440\u0435 AI \u0441 \u043C\u0430\u044F")}</span></li>
          <li><strong>1000+</strong><span>{t("\u0421\u043E\u0437\u0434\u0430\u043D\u043D\u044B\u0445 \u0432\u0438\u0434\u0435\u043E\u0440\u043E\u043B\u0438\u043A\u043E\u0432")}</span></li>
          <li><strong>∞</strong><span>{t("\u0421\u043E\u0437\u0434\u0430\u043D\u043D\u044B\u0445 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439")}</span></li>
        </ul>
        <div className="about-bio-actions">
          <button type="button" className="hero-cta about-bio-discuss" onClick={() => scrollToSection('discuss')}>{t("\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442 ")}<span className="hero-cta-arrow" aria-hidden="true">↗</span></button>
          {t(contactChannels.filter(channel => channel.label === 'Telegram' || channel.label === 'VK' || channel.label === 'ВКонтакте').map(channel => <a key={channel.label} className="hero-channel" href={channel.href} target="_blank" rel="noopener noreferrer">{t(channel.label === 'ВКонтакте' ? 'VK' : channel.label)}</a>))}
        </div>
      </div>

      <div className="container about-container">
        <ScrollReveal delay={30}>
          <h2 id="about-section-title" className="about-section-title">
            {t(aboutCopy.sectionTitle)}
          </h2>
        </ScrollReveal>

        <div className="about-stage">
          <div className="about-main">
            <ScrollReveal className="about-copy" stagger={90} delay={50}>
              <h3 id="about-title" className="about-title">
                {t(aboutCopy.title)}
              </h3>
              {t(aboutCopy.lead ? <p className="about-lead">{t(aboutCopy.lead)}</p> : null)}
              {t(aboutCopy.paragraphs.map((paragraph) => (<p className="about-text" key={paragraph}>
                  {t(paragraph)}
                </p>)))}
            </ScrollReveal>

            <ScrollReveal className="about-accents-wrap" delay={180}>
              <ul className="about-accents">
                {t(aboutCopy.accents.map((item) => (<li key={item.label}>
                    <span className="about-accent-icon-wrap">
                      <img className="about-accent-icon" src={asset(item.icon)} alt={t(item.iconAlt)} width={96} height={96} loading="lazy" decoding="async"/>
                    </span>
                    <div className="about-accent-copy">
                      <span className="about-accent-label">{t(item.label)}</span>
                      <span className="about-accent-note">{t(item.note)}</span>
                    </div>
                  </li>)))}
              </ul>
            </ScrollReveal>
          </div>

          <div className="about-visual">
            <ScrollReveal as="figure" className="about-figure" delay={140}>
              <img className="about-cutout" src={portrait} alt={t(aboutCopy.imageAlt)} width={900} height={1200} loading="lazy" decoding="async"/>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>);
}
