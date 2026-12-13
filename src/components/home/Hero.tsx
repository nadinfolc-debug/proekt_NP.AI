import { useEffect, useState, type CSSProperties } from "react";
import { contactChannels } from "../../data/contacts";
import { heroCopy } from "../../data/site";
import { scrollToSection } from "../../lib/scroll";
import CreatorScene from "./creator-flight/VideoFlightScene";

export function Hero() {
  const titleWordCount=heroCopy.titleLines.reduce((count,line)=>count+line.split(" ").length,0);
  const reduced = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    setPlaying(value => !value);
  };

  return (
    <section className="hero flow-panel flow-hero" aria-labelledby="hero-title" data-creator="true" data-video-flight="true">
      <div className="hero-media" aria-hidden="true">
        <CreatorScene paused={!playing || reduced}/>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-intro">
          <h1 id="hero-title" className="hero-type-title hero-creator-title">
            {heroCopy.titleLines.map((line,index)=><span key={line} className={`hero-title-line hero-title-line--${index+1}`}>{line.split(" ").map((word,wordIndex)=>{
              const order=heroCopy.titleLines.slice(0,index).reduce((count,text)=>count+text.split(" ").length,0)+wordIndex;
              return <span key={`${word}-${wordIndex}`}><span className="hero-title-word" style={{"--word-delay":`${order*.17}s`} as CSSProperties}>{word}</span>{" "}</span>;
            })}</span>)}
          </h1>
        <div className="hero-lead">
          {heroCopy.description.map((paragraph,paragraphIndex) => (
            <p key={paragraph} className="lead">
              {paragraph.split(" ").map((word,wordIndex)=>{
                const precedingWords=heroCopy.description.slice(0,paragraphIndex).reduce((count,text)=>count+text.split(" ").length,0);
                const delay=(titleWordCount-1)*.17+.8+.12+(precedingWords+wordIndex)*.11;
                return <span key={`${word}-${wordIndex}`}><span className="hero-description-word" style={{"--word-delay":`${delay.toFixed(2)}s`} as CSSProperties}>{word}</span>{wordIndex<paragraph.split(" ").length-1?" ":null}</span>;
              })}
            </p>
          ))}
        </div>
        </div>
        <div className="hero-actions" role="group" aria-label="Связаться">
          <a
            className="hero-cta"
            href={`#${heroCopy.section}`}
            onClick={(event) => {
              event.preventDefault();
              scrollToSection(heroCopy.section);
            }}
          >
            <span>{heroCopy.link}</span>
            <span className="hero-cta-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          {contactChannels.map((channel) => (
            <a
              key={channel.id}
              className="hero-channel"
              href={channel.href}
              target="_blank"
              rel="noreferrer"
            >
              {channel.label}
            </a>
          ))}
        </div>
      </div>
      {reduced ? null : (
        <button type="button" className="hero-pause" onClick={toggle} aria-pressed={playing}>
          {playing ? "Пауза" : "Запустить ролик"}
        </button>
      )}
    </section>
  );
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
