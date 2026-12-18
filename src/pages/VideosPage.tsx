import { t, useLanguage } from '../i18n/language';
import { VideoHandGallery } from "../components/VideoHandGallery";
import { Seo } from "../components/Seo";
export function VideosPage() {
    useLanguage();
    return (<article className="page">
      <Seo title={t("Видео — NP.AI Prikolota")} description="Короткие ролики NP.AI Prikolota: косметика, аксессуары, lifestyle и стилизация. Авторские концепты в движении."/>
      <div className="container">
        <p className="eyebrow">{t("\u041F\u043E\u0440\u0442\u0444\u043E\u043B\u0438\u043E")}</p>
        <h1>{t("\u0420\u043E\u043B\u0438\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043F\u0440\u043E\u0434\u0443\u043A\u0442 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438.")}</h1>
        <p className="lead">{t(" \u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0435\u0440\u0438\u0438. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0430\u0440\u0442\u0443 \u2014 \u0441\u043B\u0435\u0432\u0430 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0435, \u0441\u043F\u0440\u0430\u0432\u0430 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435. \u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D. ")}</p>
      </div>
      <div className="container">
        <VideoHandGallery />
      </div>
    </article>);
}
