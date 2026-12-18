import { t, useLanguage } from '../i18n/language';
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCookieConsent, setCookieConsent, type CookieConsentChoice, } from "../lib/cookie-consent";
import { initMetrikaIfAllowed, isMetrikaConfigured } from "../lib/metrika";
export function CookieBanner() {
    useLanguage();
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const existing = getCookieConsent();
        if (existing) {
            initMetrikaIfAllowed();
            setVisible(false);
            return;
        }
        setVisible(true);
    }, []);
    function choose(choice: CookieConsentChoice) {
        setCookieConsent(choice);
        setVisible(false);
        if (choice === "all")
            initMetrikaIfAllowed();
    }
    if (!visible)
        return null;
    return (<div className="cookie-banner" role="dialog" aria-labelledby="cookie-banner-title" aria-live="polite">
      <div className="cookie-banner-inner">
        <div className="cookie-banner-copy">
          <p id="cookie-banner-title" className="cookie-banner-title">{t(" \u0424\u0430\u0439\u043B\u044B cookie ")}</p>
          <p className="cookie-banner-text">
            {t(isMetrikaConfigured()
        ? "Мы используем необходимые cookie для работы сайта и, с вашего согласия, Яндекс Метрику для статистики посещений."
        : "Мы используем необходимые cookie для работы сайта.")}{t(" ")}{t(" \u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u2014 \u0432 ")}<Link to="/privacy">{t("\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0435 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445")}</Link>.
          </p>
        </div>
        <div className="cookie-banner-actions">
          <button type="button" className="cookie-banner-btn cookie-banner-btn--ghost" onClick={() => choose("necessary")}>{t(" \u0422\u043E\u043B\u044C\u043A\u043E \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0435 ")}</button>
          <button type="button" className="cookie-banner-btn cookie-banner-btn--accent" onClick={() => choose("all")}>{t(" \u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0432\u0441\u0435 ")}</button>
        </div>
      </div>
    </div>);
}
