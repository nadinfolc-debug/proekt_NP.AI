import { reviewsCopy } from "../../data/site";
import { useSectionId } from "../../lib/useSectionId";
import { ScrollReveal } from "../ScrollReveal";
import { SectionBackdrop } from "../SectionBackdrop";
import { asset } from "../../lib/asset";
import "./liquid-reviews.css";
import { useRef } from "react";
import { useLiquidVoices } from "./useLiquidVoices";

export function ReviewsSection() {
  const sectionId = useSectionId("reviews");
  const section = useRef<HTMLElement>(null);
  useLiquidVoices(section);

  return (
    <section
      ref={section}
      className="section reviews flow-panel flow-reviews"
      id={sectionId}
      aria-labelledby="reviews-title"
    >
      <SectionBackdrop />
      <img className="reviews-pearl-background" src={asset("media/liquid-reviews/background.png")} width={1672} height={941} alt="" aria-hidden="true" />
      <div className="container">
        <ScrollReveal delay={40}>
          <div className="reviews-head">
            <h2 id="reviews-title" className="reviews-title">
              {reviewsCopy.title}
            </h2>
            <p className="reviews-lead">{reviewsCopy.lead}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal as="ul" className="reviews-list" stagger={90} delay={70}>
          {reviewsCopy.items.map((item) => (
            <li className="review-card" key={item.name}>
              <div className="review-voice-surface">
              <span className="review-silver-quotes" aria-hidden="true">“</span>
              <p className="review-focus">{item.focus}</p>
              <blockquote className="review-quote">
                <p>{item.quote}</p>
              </blockquote>
              <footer className="review-meta">
                <span className="review-name">{item.name}</span>
                <span className="review-role">{item.role}</span>
              </footer>
              </div>
            </li>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
