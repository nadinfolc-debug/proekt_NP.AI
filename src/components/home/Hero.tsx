import { t, useLanguage } from '../../i18n/language';
import { useEffect, useState, type CSSProperties } from "react";
import { contactChannels } from "../../data/contacts";
import { heroCopy } from "../../data/site";
import { scrollToSection } from "../../lib/scroll";
import CreatorScene from "./creator-flight/VideoFlightScene";
export function Hero() {
    useLanguage();
    const titleWordCount = heroCopy.titleLines.reduce((count, line) => count + t(line).split(" ").length, 0);
    const reduced = usePrefersReducedMotion();
    const [mobileHero,setMobileHero] = useState(false);
    useEffect(()=>{const media=matchMedia('(max-width:1000px)');const sync=()=>setMobileHero(media.matches);sync();media.addEventListener('change',sync);return()=>media.removeEventListener('change',sync);},[]);
    const [playing, setPlaying] = useState(true);
    const toggle = () => {
        // Mobile browsers may require play() directly inside the user gesture.
        if (window.innerWidth <= 1000) {
            const video = document.querySelector<HTMLVideoElement>('.flight-background');
            if (video) { if (playing) video.pause(); else void video.play().catch(() => {}); }
        }
        setPlaying(value => !value);
    };
    return (<section className="hero flow-panel flow-hero" aria-labelledby="hero-title" data-creator="true" data-video-flight="true">
      <div className="hero-media" aria-hidden="true">
        <CreatorScene paused={!playing || reduced}/>
      </div>
      <div className="hero-shade" aria-hidden="true"/>
      <div className="container hero-content">
        <div className="hero-intro">
          <h1 id="hero-title" className="hero-type-title hero-creator-title">
            {t(heroCopy.titleLines.map((line, index) => <span key={line} className={`hero-title-line hero-title-line--${index + 1}`}>{t(t(line).split(" ").map((word, wordIndex) => {
        if(mobileHero && index===1 && wordIndex===0) word=word.charAt(0).toLowerCase()+word.slice(1);
        const order = heroCopy.titleLines.slice(0, index).reduce((count, text) => count + text.split(" ").length, 0) + wordIndex;
        return <span key={`${word}-${wordIndex}`}><span className="hero-title-word" style={{ "--word-delay": `${order * .17}s` } as CSSProperties}>{t(word)}</span>{t(" ")}</span>;
    }))}</span>))}
          </h1>
        <div className="hero-lead">
          {t(heroCopy.description.map((paragraph, paragraphIndex) => (<p key={paragraph} className="lead">
              {t(t(paragraph).split(" ").map((word, wordIndex) => {
        const precedingWords = heroCopy.description.slice(0, paragraphIndex).reduce((count, text) => count + text.split(" ").length, 0);
        const delay = (titleWordCount - 1) * .17 + .8 + .12 + (precedingWords + wordIndex) * .11;
        return <span key={`${word}-${wordIndex}`}><span className="hero-description-word" style={{ "--word-delay": `${delay.toFixed(2)}s` } as CSSProperties}>{t(word)}</span>{t(wordIndex < t(paragraph).split(" ").length - 1 ? " " : null)}</span>;
    }))}
            </p>)))}
        </div>
        </div>
        <div className="hero-actions" role="group" aria-label={t("Связаться")}>
          <a className="hero-cta" href={`#${heroCopy.section}`} onClick={(event) => {
            event.preventDefault();
            scrollToSection(heroCopy.section);
        }}>
            <span>{t(heroCopy.link)}</span>
            <span className="hero-cta-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          {t(contactChannels.map((channel) => (<a key={channel.id} className="hero-channel" href={channel.href} target="_blank" rel="noreferrer">
              {t(channel.label)}
            </a>)))}
        </div>
      </div>
      {t(reduced ? null : (<button type="button" className="hero-pause" onClick={toggle} aria-pressed={playing} aria-label={t(playing ? "Пауза" : "Запустить ролик")}>
          <span className="hero-pause-label">{t(playing ? "Пауза" : "Запустить ролик")}</span>
          <svg className="hero-pause-icon" viewBox="0 0 24 24" aria-hidden="true">{playing ? <><path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></> : <path d="m8 5 11 7-11 7Z" fill="currentColor"/>}</svg>
        </button>))}
    </section>);
}
function usePrefersReducedMotion() {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const apply = () => setReduced(media.matches);
        apply();
        media.addEventListener("change", apply);
        return () => media.removeEventListener("change", apply);
    }, []);
    return reduced;
}

