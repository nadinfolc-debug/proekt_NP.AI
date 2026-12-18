import { t, useLanguage } from '../i18n/language';
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { consentSections, legalMeta, offerSections, privacySections, } from "../data/legal";
type LegalKind = "privacy" | "offer" | "consent";
const copy: Record<LegalKind, {
    title: string;
    eyebrow: string;
    sections: typeof privacySections | typeof offerSections | typeof consentSections;
}> = {
    privacy: {
        title: "Политика обработки персональных данных",
        eyebrow: "Документы",
        sections: privacySections,
    },
    offer: {
        title: "Публичная оферта",
        eyebrow: "Документы",
        sections: offerSections,
    },
    consent: {
        title: "Согласие на обработку персональных данных",
        eyebrow: "Документы",
        sections: consentSections,
    },
};
export function LegalPage({ kind }: {
    kind: LegalKind;
}) {
    useLanguage();
    const page = copy[kind];
    return (<div className="page legal-page">
      <Seo title={t(`${page.title} — ${legalMeta.brand}`)} description={`${page.title} ${legalMeta.brand}. Актуальная версия документа.`}/>
      <div className="container narrow">
        <p className="eyebrow">{t(page.eyebrow)}</p>
        <h1>{t(page.title)}</h1>
        <p className="lead legal-updated">{t("\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E: ")}{t(legalMeta.updatedAt)}</p>

        <div className="legal-body">
          {t(page.sections.map((section) => (<section key={section.title} className="legal-block">
              <h2>{t(section.title)}</h2>
              {t(section.paragraphs.map((paragraph) => (<p key={paragraph}>{t(paragraph)}</p>)))}
            </section>)))}
        </div>

        <p className="legal-back">
          <Link to="/">{t("\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E")}</Link>
          {t(" · ")}
          <Link to="/privacy">{t("\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u041F\u0414\u043D")}</Link>
          {t(" · ")}
          <Link to="/consent">{t("\u0421\u043E\u0433\u043B\u0430\u0441\u0438\u0435")}</Link>
          {t(" · ")}
          <Link to="/offer">{t("\u041E\u0444\u0435\u0440\u0442\u0430")}</Link>
        </p>
      </div>
    </div>);
}
