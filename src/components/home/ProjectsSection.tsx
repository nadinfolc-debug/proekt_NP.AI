import { t, useLanguage } from '../../i18n/language';
import { ProjectsCarousel } from './ProjectsCarousel';
import { SitesGallery } from './SitesGallery';
import { AromaGallery } from './AromaGallery';
import { useRef, useState } from 'react';
import { asset } from '../../lib/asset';
import { useSectionId } from '../../lib/useSectionId';
import './liquid-projects.css';
const categories = ['AI-видео', 'AI-фото', 'Сайты', 'Приложения', 'Все работы'];
function GalleryVideo({ index }: {
    index: number;
}) {
    useLanguage();
    const video = useRef<HTMLVideoElement>(null);
    const [started, setStarted] = useState(false);
    const [error, setError] = useState(false);
    async function play() {
        if (!video.current)
            return;
        setError(false);
        setStarted(true);
        try {
            await video.current.play();
        }
        catch {
            setStarted(false);
            setError(true);
        }
    }
    return <div className="gallery-video-card">
    <div className="gallery-video-frame" style={{ aspectRatio: index === 1 ? '1280 / 718' : '16 / 9' }}>
      <video ref={video} className="gallery-video" src={asset(`media/liquid-projects/videos/ai-video-${index}.mp4`)} poster={asset(`media/liquid-projects/videos/poster-${index}.webp`)} preload="none" controls={started} playsInline aria-label={t(`AI-видео ${index}`)} onPlay={() => { setStarted(true); document.querySelectorAll<HTMLVideoElement>('.gallery-video').forEach(other => { if (other !== video.current)
        other.pause(); }); }}/>
      {t(!started && <button className="gallery-video-play" type="button" onClick={play} aria-label={t(`Воспроизвести AI-видео ${index}`)}><span aria-hidden="true">▶</span></button>)}
    </div>
    {t(error && <p className="gallery-video-error" role="status">{t("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043D\u0430\u0447\u0430\u0442\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0434\u0435\u043D\u0438\u0435. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.")}</p>)}
  </div>;
}
export function ProjectsSection() {
    useLanguage();
    const sectionId = useSectionId('projects');
    const [active, setActive] = useState(categories[0]);
    const [carouselIndex, setCarouselIndex] = useState(0);
    function selectCard(index: number) { setCarouselIndex(index); setActive(categories[index]); }
    const [opened, setOpened] = useState<string | null>(null);
    const galleryTitle = useRef<HTMLHeadingElement>(null);
    const returnTo = useRef<HTMLButtonElement | null>(null);
    function open(category: string, button: HTMLButtonElement) {
        returnTo.current = button;
        setActive(category);
        setCarouselIndex(categories.indexOf(category));
        setOpened(category);
        requestAnimationFrame(() => galleryTitle.current?.focus({ preventScroll: true }));
    }
    function back() {
        setOpened(null);
        requestAnimationFrame(() => {
            document.getElementById(sectionId ?? 'projects')?.scrollIntoView({ block: 'start', behavior: 'instant' });
            const button = returnTo.current?.isConnected ? returnTo.current : document.getElementById(sectionId ?? 'projects')?.querySelector<HTMLButtonElement>('.projects-carousel-card.is-active');
            button?.focus({ preventScroll: true });
        });
    }
    return (<section className="section projects flow-panel flow-projects liquid-projects" id={sectionId} aria-labelledby="projects-title">
      <picture>{t(!opened && <source media="(min-width:1001px)" srcSet={asset('media/liquid-services/background.webp')}/>)}<source media="(max-width:1000px)" srcSet={asset('media/liquid-services/mobile-background.png')}/><img className="projects-liquid-background" src={asset('media/liquid-projects/background.webp')} width={1670} height={942} alt={t("")} loading="lazy" decoding="async"/></picture>
      <div className="container gallery-content">
        <header className="gallery-heading">
          <h2 id="projects-title">{t("\u041F\u0440\u043E\u0435\u043A\u0442\u044B")}</h2>
          <p>{t("\u041E\u0442 \u0442\u0432\u043E\u0440\u0447\u0435\u0441\u043A\u043E\u0439 \u0438\u0434\u0435\u0438 \u0434\u043E \u0433\u043E\u0442\u043E\u0432\u043E\u0433\u043E \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0433\u043E \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430")}</p>
        </header>
        <div className="gallery-categories" role="group" aria-label={t("Категории проектов")}>
          {t(categories.map(category => <button key={category} type="button" className="hero-channel gallery-category" aria-pressed={active === category} onClick={event => { if (category === 'Все работы') {
        setActive(category);
        setOpened(null);
    }
    else if (opened)
        open(category, event.currentTarget);
    else
        selectCard(categories.indexOf(category)); }}>{t(category)}</button>))}
        </div>
        {t(opened ? <div className={`gallery-category-view${opened === 'AI-видео' ? ' gallery-category-view--video' : ''}`}>
          <button type="button" className="hero-channel gallery-back" onClick={back}>{t(opened === 'AI-видео' ? '← Назад к проектам' : '← Все категории')}</button>
          <h3 ref={galleryTitle} tabIndex={-1}>{t(opened)}</h3>
          {t(opened === 'AI-видео' ? <>
            <div className="gallery-video-grid"><GalleryVideo index={1}/><GalleryVideo index={2}/></div>
            <div className="gallery-video-social"><p>{t("\u0411\u043E\u043B\u044C\u0448\u0435 \u043C\u043E\u0438\u0445 \u0440\u0430\u0431\u043E\u0442 \u0432 \u0441\u043E\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0445 \u0441\u0435\u0442\u044F\u0445")}</p><div><a className="hero-channel" href="https://t.me/NP_AI_Prikolota" target="_blank" rel="noreferrer">Telegram</a><a className="hero-channel" href="https://vk.ru/np.ai_prikolota" target="_blank" rel="noreferrer">VK</a></div></div>
          </> : opened === 'AI-фото' ? <AromaGallery /> : opened === 'Сайты' ? <SitesGallery /> : <p className="gallery-empty" role="status">{t("\u0420\u0430\u0431\u043E\u0442\u044B \u044D\u0442\u043E\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u0441\u043A\u043E\u0440\u043E \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F.")}</p>)}
        </div> : <ProjectsCarousel index={carouselIndex} onSelect={selectCard} onOpen={open}/>)}
      </div>
    </section>);
}
