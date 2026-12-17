import { ctaCopy } from "../data/site";
import { useSectionId } from "../lib/useSectionId";
import { LeadForm } from "./LeadForm";
import { ScrollReveal } from "./ScrollReveal";
import { SectionBackdrop } from "./SectionBackdrop";
import { asset } from "../lib/asset";
import "./liquid-contact.css";
import { contactChannels } from "../data/contacts";

export function CtaBand({
  showFaqLink: _showFaqLink = true,
}: {
  showFaqLink?: boolean;
}) {
  const sectionId = useSectionId("discuss");
  const [sent, setSent] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const connectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (sent || !connectionRef.current) return;
    const { gsap } = getGsap();
    const media = gsap.matchMedia();
    media.add('(min-width:1001px) and (prefers-reduced-motion:no-preference)', () => {
      const root = connectionRef.current!;
      const form = root.querySelector('.cta-form');
      if (!form) return;
      const timeline = gsap.timeline({scrollTrigger:{trigger:root,start:'top 86%',once:true},defaults:{ease:'power3.out'}});
      timeline.fromTo(root.querySelectorAll('.cta-title,.connection-desktop-lead,.cta-note'),{opacity:0},{opacity:1,duration:.6,stagger:.07},0)
        .fromTo(form,{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'blur(0px)',duration:.75},.12)
        .fromTo(form.querySelectorAll('.cta-fields-row > .cta-field,.cta-form > .cta-field,.cta-agree'),{opacity:0},{opacity:1,duration:.4,stagger:.055},.28)
        .fromTo(root.querySelectorAll('.cta-submit,.connection-socials'),{opacity:0},{opacity:1,duration:.4,stagger:.06},.65);
      // Finish the entrance when someone starts typing; never animate a field under input.
      const finishEntrance = () => timeline.progress(1);
      form.addEventListener('focusin',finishEntrance);
      return () => form.removeEventListener('focusin',finishEntrance);
    });
    return () => media.revert();
  }, [sent]);
  useEffect(() => {
    if (!sent) return;
    successRef.current?.focus({ preventScroll: true });
    successRef.current?.scrollIntoView({ block: "center", behavior: "auto" });
  }, [sent]);
  const [titleMain, titleAccent = ""] = ctaCopy.title.split(" ");

  return (
    <section ref={connectionRef} className={`cta-band flow-panel flow-cta${sent ? " cta-band--sent" : ""}`} id={sectionId} aria-labelledby="cta-title">
      {!sent && <SectionBackdrop />}
      {!sent && <img className="contact-pearl-background" src={asset("media/liquid-contact/background.png")} width={1672} height={941} alt="" aria-hidden="true" />}
      <div className="container">
        {sent ? (
          <div className="cta-success" role="status" tabIndex={-1} ref={successRef}>
            <h2 id="cta-title">Заявка отправлена</h2>
            <p>Спасибо! Отвечу в выбранном вами канале связи.</p>
          </div>
        ) : (
        <ScrollReveal className="cta-inner cta-inner--form" stagger={120} delay={40}>
          <div className="cta-copy">
            <p className="cta-eyebrow">Контакты</p>
            <h2 id="cta-title" className="cta-title">
              <span className="connection-desktop-title">Обсудим ваш проект</span>
              <span className="connection-original-title">
              <span className="cta-title-main">{titleMain}</span>{" "}
              <span className="cta-title-accent">{titleAccent}</span>
              </span>
            </h2>
            <p className="connection-desktop-lead">Расскажите о своей идее, а я помогу воплотить её в цифровую реальность</p>
            <p className="cta-lead">{ctaCopy.paragraphs[0]}</p>
            <p className="cta-note">
              <span className="cta-note-icon" aria-hidden="true">
                ✈
              </span>
              <span>{ctaCopy.paragraphs[1]}</span>
            </p>
          </div>

          <div className="cta-side">
            <LeadForm onSent={() => setSent(true)} />
            <div className="connection-socials">
              {contactChannels.filter(channel => channel.id === 'telegram' || channel.id === 'vk').map(channel => <a key={channel.id} className="hero-channel" href={channel.href} target="_blank" rel="noopener noreferrer">{channel.id === 'vk' ? 'VK' : channel.label}</a>)}
            </div>
          </div>
        </ScrollReveal>
        )}
      </div>
    </section>
  );
}
import { useEffect, useRef, useState } from "react";
import { getGsap } from "../lib/gsap";
