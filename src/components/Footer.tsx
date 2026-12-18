import { t, useLanguage } from '../i18n/language';
import { Link } from "react-router-dom";
import { contactChannels } from "../data/contacts";
import { legalMeta } from "../data/legal";
import { SectionBackdrop } from "./SectionBackdrop";
export function Footer() {
    useLanguage();
    const year = new Date().getFullYear();
    return (<footer className="footer">
      <SectionBackdrop />
      <div className="container footer-grid">
        <div className="footer-col footer-col-social">
          <p className="footer-col-title">{t("\u0421\u043E\u0446\u0441\u0435\u0442\u0438")}</p>
          <nav className="footer-nav footer-nav-social" aria-label={t("Соцсети")}>
            {t(contactChannels.map((channel) => (<a key={channel.id} className="footer-social" href={channel.href} target="_blank" rel="noreferrer">
                {t(channel.label)}
              </a>)))}
          </nav>
        </div>

        <div className="footer-col footer-col-docs">
          <p className="footer-col-title">{t("\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B")}</p>
          <nav className="footer-nav footer-nav-docs" aria-label={t("Документы")}>
            <Link to="/privacy">{t("\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445")}</Link>
            <Link to="/consent">{t("\u0421\u043E\u0433\u043B\u0430\u0441\u0438\u0435 \u043D\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445")}</Link>
            <Link to="/offer">{t("\u041F\u0443\u0431\u043B\u0438\u0447\u043D\u0430\u044F \u043E\u0444\u0435\u0440\u0442\u0430")}</Link>
          </nav>
        </div>

        <div className="footer-col footer-col-brand">
          <p className="footer-col-title">{t("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")}</p>
          <a className="footer-mail" href={`mailto:${legalMeta.email}`}>
            {t(legalMeta.email)}
          </a>
          <p className="footer-requisites">
            {t(legalMeta.operatorFull)}
            <br />{t(" \u0418\u041D\u041D ")}{t(legalMeta.inn)}
          </p>
          <p className="footer-year">
            <span className="footer-brand-line">
              <span>NP.AI</span> Prikolota
            </span>
            <span className="footer-sep" aria-hidden="true">
              ·
            </span>
            © {t(year)}
            <span className="footer-sep" aria-hidden="true">
              ·
            </span>
            <Link to="/admin" className="footer-cabinet">{t(" \u041A\u0430\u0431\u0438\u043D\u0435\u0442 ")}</Link>
          </p>
        </div>
      </div>
    </footer>);
}
