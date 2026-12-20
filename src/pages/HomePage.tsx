import { t, useLanguage } from '../i18n/language';
import { CtaBand } from "../components/CtaBand";
import { FlowRise } from "../components/FlowRise";
import { AboutSection } from "../components/home/AboutSection";
import { FaqSection } from "../components/home/FaqSection";
import { HelpSection } from "../components/home/HelpSection";
import { Hero } from "../components/home/Hero";
import { ProjectsSection } from "../components/home/ProjectsSection";
import { ReviewsSection } from "../components/home/ReviewsSection";
import { Seo } from "../components/Seo";
import { useDesktopPaging } from '../lib/useDesktopPaging';
const description = "Нейрофото, нейровидео, контент и сайты для бизнеса, брендов и личных проектов — от кадра до цельной подачи.";
export function HomePage() {
    useDesktopPaging();
    useLanguage();
    return (<FlowRise>
      <div className="flow-page">
        <Seo title={t("NP.AI Prikolota — AI-визуал, контент и сайты")} description={description}/>

        <div className="flow-slot flow-slot-hero">
          <Hero />
        </div>

        <div className="flow-slot flow-slot-help">
          <HelpSection />
        </div>

        <div className="flow-slot flow-slot-projects">
          <ProjectsSection />
        </div>

        <div className="flow-slot flow-slot-about">
          <AboutSection />
        </div>

        <div className="flow-slot flow-slot-faq">
          <FaqSection />
        </div>

        <div className="flow-slot flow-slot-reviews">
          <ReviewsSection />
        </div>

        <div className="flow-slot flow-slot-cta">
          <CtaBand />
        </div>
      </div>
    </FlowRise>);
}
