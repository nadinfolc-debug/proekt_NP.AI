import { useEffect, useState } from "react";
import { contactChannels } from "../../data/contacts";
import { heroCopy } from "../../data/site";
import { scrollToSection } from "../../lib/scroll";
import TextType from "../TextType";
import CreatorScene from "./creator-flight/VideoFlightScene";

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const compact = usePrefersCompactHero();
  const [playing, setPlaying] = useState(true);
  const staticTitle = reduced || compact;

  const toggle = () => {
    setPlaying(value => !value);
  };

  return (
    <section className="hero flow-panel flow-hero" aria-labelledby="hero-title" data-creator="true">
      <div className="hero-media" aria-hidden="true">
        <CreatorScene paused={!playing || reduced}/>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-content">
        {staticTitle ? (
          <h1 id="hero-title" className="hero-type-title">
            {heroCopy.typed[0]}
          </h1>
        ) : (
          <TextType
            id="hero-title"
            as="h1"
            className="hero-type-title"
            text={[...heroCopy.typed]}
            typingSpeed={75}
            pauseDuration={1800}
            deletingSpeed={35}
            deleteMode="vanish"
            typeEffect="fade"
            mistakes={0}
            cursorStyle="bar"
            cursorGlide
            showCursor
            cursorColor="currentColor"
            prefixColor="currentColor"
            cursorBlinkDuration={0.55}
            cursorCharacter="_"
            prefix=""
            variableSpeed={{ min: 40, max: 170 }}
            startOnVisible
          />
        )}
        <div className="hero-lead">
          {heroCopy.description.map((paragraph) => (
            <p key={paragraph} className="lead">
              {paragraph}
            </p>
          ))}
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

/** On phones show the full headline at once — typing mid-word looks broken. */
function usePrefersCompactHero() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 860px)");
    const apply = () => setCompact(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return compact;
}
