import { t, useLanguage } from '../i18n/language';
import { ctaCopy } from "../data/site";
import { useSectionId } from "../lib/useSectionId";
import { LeadForm } from "./LeadForm";
import { ScrollReveal } from "./ScrollReveal";
import { SectionBackdrop } from "./SectionBackdrop";
import { asset } from "../lib/asset";
import "./liquid-contact.css";
import { contactChannels } from "../data/contacts";
export function CtaBand({ showFaqLink: _showFaqLink = true, }: {
    showFaqLink?: boolean;
}) {
    useLanguage();
    const sectionId = useSectionId("discuss");
    const [sent, setSent] = useState(false);
    const successRef = useRef<HTMLDivElement>(null);
    const connectionRef = useRef<HTMLElement>(null);
    useEffect(() => {
        if (sent || !connectionRef.current)
            return;
        const { gsap } = getGsap();
        const media = gsap.matchMedia();
        media.add('(min-width:1001px) and (prefers-reduced-motion:no-preference)', () => {
            const root = connectionRef.current!;
            const form = root.querySelector('.cta-form');
            if (!form)
                return;
            const timeline = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 86%', once: true }, defaults: { ease: 'power3.out' } });
            timeline.fromTo(root.querySelectorAll('.cta-title,.connection-desktop-lead,.cta-note'), { opacity: 0 }, { opacity: 1, duration: .6, stagger: .07 }, 0)
                .fromTo(form, { opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', duration: .75 }, .12)
                .fromTo(form.querySelectorAll('.cta-fields-row > .cta-field,.cta-form > .cta-field,.cta-agree'), { opacity: 0 }, { opacity: 1, duration: .4, stagger: .055 }, .28)
                .fromTo(root.querySelectorAll('.cta-submit,.connection-socials'), { opacity: 0 }, { opacity: 1, duration: .4, stagger: .06 }, .65);
            // Finish the entrance when someone starts typing; never animate a field under input.
            const finishEntrance = () => timeline.progress(1);
            form.addEventListener('focusin', finishEntrance);
            return () => form.removeEventListener('focusin', finishEntrance);
        });
        return () => media.revert();
    }, [sent]);
    useEffect(() => {
        if (!sent)
            return;
        successRef.current?.focus({ preventScroll: true });
        successRef.current?.scrollIntoView({ block: "center", behavior: "auto" });
    }, [sent]);
    const [titleMain, titleAccent = ""] = ctaCopy.title.split(" ");
    return (<section ref={connectionRef} className={`cta-band flow-panel flow-cta${sent ? " cta-band--sent" : ""}`} id={sectionId} aria-labelledby="cta-title">
      {t(!sent && <SectionBackdrop />)}
      {t(!sent && <img className="contact-pearl-background" src={asset("media/liquid-contact/background.png")} width={1672} height={941} alt={t("")} aria-hidden="true"/>)}
      <div className="container">
        {t(sent ? (<div className="cta-success" role="status" tabIndex={-1} ref={successRef}>
            <h2 id="cta-title">{t("\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430")}</h2>
            <p>{t("\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u041E\u0442\u0432\u0435\u0447\u0443 \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u0432\u0430\u043C\u0438 \u043A\u0430\u043D\u0430\u043B\u0435 \u0441\u0432\u044F\u0437\u0438.")}</p>
          </div>) : (<ScrollReveal className="cta-inner cta-inner--form" stagger={120} delay={40}>
          <div className="cta-copy">
            <p className="cta-eyebrow">{t("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")}</p>
            <h2 id="cta-title" className="cta-title">
              <span className="connection-desktop-title">{t("\u041E\u0431\u0441\u0443\u0434\u0438\u043C \u0432\u0430\u0448 \u043F\u0440\u043E\u0435\u043A\u0442")}</span>
              <span className="connection-original-title">
              <span className="cta-title-main">{t(titleMain)}</span>{t(" ")}
              <span className="cta-title-accent">{t(titleAccent)}</span>
              </span>
            </h2>
            <p className="connection-desktop-lead">{t("\u0420\u0430\u0441\u0441\u043A\u0430\u0436\u0438\u0442\u0435 \u043E \u0441\u0432\u043E\u0435\u0439 \u0438\u0434\u0435\u0435, \u0430 \u044F \u043F\u043E\u043C\u043E\u0433\u0443 \u0432\u043E\u043F\u043B\u043E\u0442\u0438\u0442\u044C \u0435\u0451 \u0432 \u0446\u0438\u0444\u0440\u043E\u0432\u0443\u044E \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C")}</p>
            <p className="cta-lead">{t(ctaCopy.paragraphs[0])}</p>
            <p className="cta-note">
              <span className="cta-note-icon" aria-hidden="true">
                ✈
              </span>
              <span>{t(ctaCopy.paragraphs[1])}</span>
            </p>
          </div>

          <div className="cta-side">
            <LeadForm onSent={() => setSent(true)}/>
            <div className="connection-socials">
              {t(contactChannels.filter(channel => channel.id === 'telegram' || channel.id === 'vk').map(channel => <a key={channel.id} className="hero-channel" href={channel.href} target="_blank" rel="noopener noreferrer">{t(channel.id === 'vk' ? 'VK' : channel.label)}</a>))}
            </div>
          </div>
        </ScrollReveal>))}
      </div>
    </section>);
}
import { useEffect, useRef, useState } from "react";
import { getGsap } from "../lib/gsap";
