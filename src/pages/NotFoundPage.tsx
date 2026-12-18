import { t, useLanguage } from '../i18n/language';
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
export function NotFoundPage() {
    useLanguage();
    return (<article className="page empty-page">
      <Seo title={t("Страница не найдена — NP.AI Prikolota")} description="Такой страницы на сайте NP.AI Prikolota нет."/>
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>{t("\u0422\u0430\u043A\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u043D\u0435\u0442.")}</h1>
        <p className="lead">{t("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0430\u0434\u0440\u0435\u0441 \u0438\u043B\u0438 \u0432\u0435\u0440\u043D\u0438\u0442\u0435\u0441\u044C \u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u043C \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C.")}</p>
        <div className="hero-actions">
          <Link className="button button-accent" to="/">{t(" \u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E ")}</Link>
          <Link className="button" to="/projects">{t(" \u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442\u044B ")}</Link>
        </div>
      </div>
    </article>);
}
