import { ProjectsCarousel } from './ProjectsCarousel';
import { SitesGallery } from './SitesGallery';
import { AromaGallery } from './AromaGallery';
import { useRef, useState } from 'react';
import { asset } from '../../lib/asset';
import { useSectionId } from '../../lib/useSectionId';
import './liquid-projects.css';

const categories = ['AI-видео', 'AI-фото', 'Сайты', 'Приложения', 'Все работы'];


function GalleryVideo({index}: {index: number}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  async function play() {
    if (!video.current) return;
    setError(false);
    setStarted(true);
    try { await video.current.play(); }
    catch { setStarted(false); setError(true); }
  }
  return <div className="gallery-video-card">
    <div className="gallery-video-frame" style={{aspectRatio: index === 1 ? '1280 / 718' : '16 / 9'}}>
      <video ref={video} className="gallery-video" src={asset(`media/liquid-projects/videos/ai-video-${index}.mp4`)} poster={asset(`media/liquid-projects/videos/poster-${index}.webp`)} preload="none" controls={started} playsInline aria-label={`AI-видео ${index}`} onPlay={() => {setStarted(true);document.querySelectorAll<HTMLVideoElement>('.gallery-video').forEach(other => {if (other !== video.current) other.pause();});}} />
      {!started && <button className="gallery-video-play" type="button" onClick={play} aria-label={`Воспроизвести AI-видео ${index}`}><span aria-hidden="true">▶</span></button>}
    </div>
    {error && <p className="gallery-video-error" role="status">Не удалось начать воспроизведение. Нажмите ещё раз.</p>}
  </div>;
}

export function ProjectsSection() {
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
  return (
    <section className="section projects flow-panel flow-projects liquid-projects" id={sectionId} aria-labelledby="projects-title">
      <picture>{!opened&&<source media="(min-width:1001px)" srcSet={asset('media/liquid-services/background.webp')}/>}<img className="projects-liquid-background" src={asset('media/liquid-projects/background.webp')} width={1670} height={942} alt="" loading="lazy" decoding="async" /></picture>
      <div className="container gallery-content">
        <header className="gallery-heading">
          <h2 id="projects-title">Проекты</h2>
          <p>От творческой идеи до готового цифрового продукта</p>
        </header>
        <div className="gallery-categories" role="group" aria-label="Категории проектов">
          {categories.map(category => <button key={category} type="button" className="hero-channel gallery-category" aria-pressed={active === category} onClick={event => { if (category === 'Все работы') {setActive(category);setOpened(null);} else if (opened) open(category, event.currentTarget); else selectCard(categories.indexOf(category)); }}>{category}</button>)}
        </div>
        {opened ? <div className={`gallery-category-view${opened === 'AI-видео' ? ' gallery-category-view--video' : ''}`}>
          <button type="button" className="hero-channel gallery-back" onClick={back}>{opened === 'AI-видео' ? '← Назад к проектам' : '← Все категории'}</button>
          <h3 ref={galleryTitle} tabIndex={-1}>{opened}</h3>
          {opened === 'AI-видео' ? <>
            <div className="gallery-video-grid"><GalleryVideo index={1} /><GalleryVideo index={2} /></div>
            <div className="gallery-video-social"><p>Больше моих работ в социальных сетях</p><div><a className="hero-channel" href="https://t.me/NP_AI_Prikolota" target="_blank" rel="noreferrer">Telegram</a><a className="hero-channel" href="https://vk.ru/np.ai_prikolota" target="_blank" rel="noreferrer">VK</a></div></div>
          </> : opened === 'AI-фото' ? <AromaGallery /> : opened === 'Сайты' ? <SitesGallery /> : <p className="gallery-empty" role="status">Работы этой категории скоро появятся.</p>}
        </div> : <ProjectsCarousel index={carouselIndex} onSelect={selectCard} onOpen={open} />}
      </div>
    </section>
  );
}
