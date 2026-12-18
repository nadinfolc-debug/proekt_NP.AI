import { t, useLanguage } from '../../i18n/language';
import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { asset } from '../../lib/asset';
const names = ['AI-видео', 'AI-фото', 'Сайты', 'Приложения'];
const descriptions = ['Девушка в горах', 'Парфюмерия и косметика', 'Ноутбук и смартфон', 'Смартфон с интерфейсом'];
export function ProjectsCarousel({ index, onSelect, onOpen }: {
    index: number;
    onSelect: (index: number) => void;
    onOpen: (name: string, button: HTMLButtonElement) => void;
}) {
    useLanguage();
    const reduced = useReducedMotion();
    const [dragOffset, setDragOffset] = useState(0);
    const gesture = useRef({ x: 0, y: 0, dragging: false, pointer: -1 });
    const suppressClick = useRef(false);
    const step = (direction: number) => onSelect((index + direction + names.length) % names.length);
    return <div className="projects-carousel" role="region" aria-roledescription="карусель" aria-label={t("Направления проектов")} onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
    } }}>
    <div className="projects-carousel-stage" onPointerDown={event => { if (!event.isPrimary || event.button !== 0)
        return; suppressClick.current = false; gesture.current = { x: event.clientX, y: event.clientY, dragging: false, pointer: event.pointerId }; }} onPointerMove={event => { const drag = gesture.current; if (drag.pointer !== event.pointerId)
        return; const dx = event.clientX - drag.x; if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(event.clientY - drag.y)) {
        drag.dragging = true;
        setDragOffset(Math.max(-90, Math.min(90, dx * .35)));
        suppressClick.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
    } }} onPointerUp={event => { const drag = gesture.current; if (drag.pointer !== event.pointerId)
        return; const dx = event.clientX - drag.x; if (drag.dragging && Math.abs(dx) > 40)
        step(dx < 0 ? 1 : -1); gesture.current.pointer = -1; setDragOffset(0); if (event.currentTarget.hasPointerCapture(event.pointerId))
        event.currentTarget.releasePointerCapture(event.pointerId); }} onPointerCancel={() => { gesture.current.pointer = -1; setDragOffset(0); suppressClick.current = true; }}>
      {t(names.map((name, card) => {
        const relative = (card - index + 4) % 4;
        const position = relative === 3 ? -1 : relative;
        const center = position === 0;
        const rear = position === 2;
        return <motion.button key={name} type="button" className={`gallery-cover-card projects-carousel-card${center ? ' is-active' : ''}`} initial={false} animate={{ x: `calc(${center || rear ? 0 : position * 69}% + ${dragOffset}px)`, y: rear ? -14 : 0, scale: center ? 1 : rear ? .55 : .72, rotateY: center || rear ? 0 : position * -24, opacity: rear ? 0 : center ? 1 : .68 }} transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 28 }} style={{ zIndex: center ? 3 : rear ? 0 : 2, pointerEvents: rear ? 'none' : 'auto' }} tabIndex={rear ? -1 : 0} aria-hidden={rear || undefined} aria-label={t(center ? `Открыть галерею: ${name}` : `В центр: ${name}`)} onClick={event => { if (suppressClick.current) {
            suppressClick.current = false;
            return;
        } if (center)
            onOpen(name, event.currentTarget);
        else
            onSelect(card); }}>
          <span className="gallery-cover-image"><img src={asset(`media/liquid-projects/cover-${card + 1}.webp`)} alt={t(descriptions[card])} width={1672} height={941} draggable={false} loading="lazy" decoding="async"/></span>
          <span className="gallery-cover-label"><span>{t(name)}</span><span aria-hidden="true">{t(center ? '↗' : '↔')}</span></span>
        </motion.button>;
    }))}
    </div>
    <div className="projects-carousel-controls">
      <button type="button" className="hero-channel" onClick={() => step(-1)} aria-label={t("Предыдущее направление")}>←</button>
      <div className="projects-carousel-dots" role="group" aria-label={t("Положение в карусели")}>{t(names.map((name, card) => <button type="button" key={name} aria-label={t(`Показать: ${name}`)} aria-pressed={index === card} onClick={() => onSelect(card)}><span /></button>))}</div>
      <button type="button" className="hero-channel" onClick={() => step(1)} aria-label={t("Следующее направление")}>→</button>
    </div>
    <p className="projects-carousel-status" aria-live="polite" aria-atomic="true">{t(index + 1)} / 4 · {t(names[index])}</p>
  </div>;
}
