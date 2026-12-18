import { t, useLanguage } from '../../i18n/language';
import { useId, useState } from "react";
import { homeFaqCopy } from "../../data/site";
import { useSectionId } from "../../lib/useSectionId";
import { ScrollReveal } from "../ScrollReveal";
import { SectionBackdrop } from "../SectionBackdrop";
import { asset } from "../../lib/asset";
import "./liquid-faq.css";
export function FaqSection() {
    useLanguage();
    const sectionId = useSectionId("faq");
    const baseId = useId();
    const [openIndex, setOpenIndex] = useState(0);
    return (<section className="section home-faq flow-panel flow-faq" id={sectionId} aria-labelledby="home-faq-title">
      <SectionBackdrop />
      <img className="faq-pearl-background" src={asset("media/liquid-faq/background.png")} alt={t("")} aria-hidden="true"/>
      <div className="container">
        <ScrollReveal delay={40}>
          <div className="home-faq-head">
            <h2 id="home-faq-title" className="home-faq-title">
              {t(homeFaqCopy.title)}
            </h2>
            <p className="home-faq-lead">{t(homeFaqCopy.lead)}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal className="home-faq-panel" delay={70}>
          <div className="faq-wrap home-faq-wrap">
            {t(homeFaqCopy.items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (<div className="faq-item" key={item.q}>
                  <h3>
                    <button id={buttonId} type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpenIndex(open ? -1 : index)}>
                      {t(item.q)}
                      <span aria-hidden="true">{t(open ? "−" : "+")}</span>
                    </button>
                  </h3>
                  {t(open ? (<p id={panelId} role="region" aria-labelledby={buttonId}>
                      {t(item.a)}
                    </p>) : null)}
                </div>);
    }))}
          </div>
        </ScrollReveal>
      </div>
    </section>);
}
