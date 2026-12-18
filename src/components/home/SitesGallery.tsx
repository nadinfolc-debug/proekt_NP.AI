import { t, useLanguage } from '../../i18n/language';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import screenshots from './previous-site-photos.json';
import { asset } from '../../lib/asset';
export function SitesGallery() {
    useLanguage();
    const dialog = useRef<HTMLDialogElement>(null), reduced = useReducedMotion();
    const [index, setIndex] = useState(0), [zoom, setZoom] = useState(false);
    const touch = useRef<{
        x: number;
        y: number;
    } | null>(null);
    function show() { setIndex(0); setZoom(false); dialog.current?.showModal(); }
    function step(delta: number) { setZoom(false); setIndex(i => (i + delta + screenshots.length) % screenshots.length); }
    function close() { if (document.fullscreenElement === dialog.current)
        void document.exitFullscreen(); dialog.current?.close(); }
    return <motion.div className="sites-gallery" initial={{ opacity: 0, scale: reduced ? 1 : .98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : .35 }}>
  <div className="sites-project-grid">
   <article className="sites-project-card">
    <div className="sites-project-cover"><img src={asset('media/liquid-projects/sites/socvet.webp')} alt={t("Первый экран интернет-магазина Соцвет")} width={1672} height={941} loading="lazy" decoding="async"/></div>
    <div className="sites-project-body"><h4>{t("\u00AB\u0421\u043E\u0446\u0432\u0435\u0442\u00BB \u2014 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442-\u043C\u0430\u0433\u0430\u0437\u0438\u043D \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u043E\u0439 \u0444\u043B\u043E\u0440\u0438\u0441\u0442\u0438\u043A\u0438")}</h4>
     <p>{t("\u0414\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442-\u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0430 \u0441 \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u044B\u043C \u0434\u0438\u0437\u0430\u0439\u043D\u043E\u043C, \u0430\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u043E\u0439 \u0432\u0451\u0440\u0441\u0442\u043A\u043E\u0439, \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u043E\u043C \u0442\u043E\u0432\u0430\u0440\u043E\u0432, \u043A\u043E\u0440\u0437\u0438\u043D\u043E\u0439, \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435\u043C \u0437\u0430\u043A\u0430\u0437\u043E\u0432 \u0438 \u043B\u0438\u0447\u043D\u044B\u043C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u043E\u043C \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044F.")}</p>
     <p>{t("\u041F\u043E\u043B\u043D\u044B\u0439 \u0446\u0438\u043A\u043B \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u2014 \u043E\u0442 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438 \u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F AI-\u0432\u0438\u0437\u0443\u0430\u043B\u0430 \u0434\u043E \u0440\u0435\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438 \u0438 \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u0441\u0430\u0439\u0442\u0430.")}</p>
     <a className="hero-channel sites-project-action" href="https://nadinfolc-debug-socvet-bloom-bouquet-studio-9e26.twc1.net/" target="_blank" rel="noopener noreferrer">{t("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0430\u0439\u0442 ")}<span aria-hidden="true">↗</span></a>
    </div>
   </article>
   <article className="sites-project-card">
    <button type="button" className="sites-project-cover sites-previous-cover" onClick={show} aria-label={t("Открыть галерею предыдущей версии сайта")}><img src={asset('media/liquid-projects/sites/previous.webp')} alt={t("Предыдущая версия сайта NP.AI Prikolota")} width={1672} height={941} loading="lazy" decoding="async"/></button>
    <div className="sites-project-body"><h4>{t("NP.AI Prikolota \u2014 \u0438\u0441\u0442\u043E\u0440\u0438\u044F \u0440\u0435\u0434\u0438\u0437\u0430\u0439\u043D\u0430")}</h4>
     <p>{t("\u041E\u0442 \u0438\u0434\u0435\u0438 \u043A \u043D\u043E\u0432\u043E\u0439 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0439 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438. \u041F\u0435\u0440\u0435\u0434 \u0432\u0430\u043C\u0438 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u043C\u043E\u0435\u0433\u043E \u0441\u0430\u0439\u0442\u0430 NP.AI Prikolota. \u0410 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0435\u0433\u043E \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u0440\u0435\u0434\u0438\u0437\u0430\u0439\u043D\u0430 \u0432\u044B \u0432\u0438\u0434\u0438\u0442\u0435 \u043F\u0440\u044F\u043C\u043E \u0441\u0435\u0439\u0447\u0430\u0441.")}</p>
     <p>{t("\u042D\u0442\u043E\u0442 \u0441\u0430\u0439\u0442 \u2014 \u043F\u0440\u0438\u043C\u0435\u0440 \u043C\u043E\u0438\u0445 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439 \u0432 \u0434\u0438\u0437\u0430\u0439\u043D\u0435, \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0435 \u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u0446\u0438\u0444\u0440\u043E\u0432\u044B\u0445 \u0440\u0435\u0448\u0435\u043D\u0438\u0439.")}</p>
     <button className="hero-channel sites-project-action" onClick={show}>{t("\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F ")}<span aria-hidden="true">↗</span></button>
    </div>
   </article>
  </div>
  <dialog ref={dialog} className="aroma-lightbox previous-site-lightbox" aria-label={t("Предыдущая версия NP.AI Prikolota — галерея")} onKeyDown={e => { if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
    } if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
    } }}>
   <div className="aroma-tools"><button onClick={close}>{t("\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u00D7")}</button><button aria-pressed={zoom} onClick={() => setZoom(v => !v)}>{t(zoom ? 'Вписать в экран' : 'Исходный размер')}</button><button onClick={() => { if (document.fullscreenElement)
        void document.exitFullscreen();
    else
        void dialog.current?.requestFullscreen(); }}>{t("\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u26F6")}</button></div>
   <div className={`previous-site-stage${zoom ? ' is-zoomed' : ''}`} onTouchStart={e => { touch.current = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY }; }} onTouchEnd={e => { if (!touch.current)
        return; const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y; if (!zoom && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
        step(dx < 0 ? 1 : -1); touch.current = null; }}>
    <AnimatePresence mode="wait" initial={false}><motion.img key={index} src={asset(`media/liquid-projects/sites/previous-originals/${screenshots[index].id}.png`)} alt={t(`Предыдущая версия NP.AI Prikolota — ${screenshots[index].name}`)} width={screenshots[index].width} height={screenshots[index].height} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .18 }}/></AnimatePresence>
   </div>
   <div className="aroma-tools"><button aria-label={t("Предыдущее изображение")} onClick={() => step(-1)}>←</button><span aria-live="polite">{t(index + 1)} / {t(screenshots.length)} · {t(screenshots[index].name)}</span><button aria-label={t("Следующее изображение")} onClick={() => step(1)}>→</button></div>
  </dialog>
 </motion.div>;
}
