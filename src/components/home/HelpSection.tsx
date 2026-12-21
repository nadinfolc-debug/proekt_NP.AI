import { t, useLanguage } from '../../i18n/language';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { helpBlocks } from '../../data/site';
import { asset } from '../../lib/asset';
import { useSectionId } from '../../lib/useSectionId';
import { scrollToSection } from '../../lib/scroll';
import './liquid-services.css';
import { useHeroServicesBlend } from './useHeroServicesBlend';
import { useOrbitEnergy } from './useOrbitEnergy';
export function HelpSection() {
    useHeroServicesBlend();
    useOrbitEnergy();
    useLanguage();
    const sectionId = useSectionId('help'), panel = useRef<HTMLDivElement>(null), returnFocus = useRef<HTMLElement | null>(null);
    const [selected, setSelected] = useState<number | null>(null), [hovered, setHovered] = useState<number | null>(null);
    const service = selected === null ? null : helpBlocks[selected];
    function open(index: number) { returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null; setSelected(index); }
    useEffect(() => {
        if (selected === null)
            return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        panel.current?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
        const key = (event: KeyboardEvent) => {
            if (event.key === 'Escape')
                setSelected(null);
            if (event.key !== 'Tab')
                return;
            const nodes = panel.current?.querySelectorAll<HTMLElement>('button,a[href]');
            if (!nodes?.length)
                return;
            const a = nodes[0], b = nodes[nodes.length - 1];
            if (event.shiftKey && document.activeElement === a) {
                event.preventDefault();
                b.focus();
            }
            else if (!event.shiftKey && document.activeElement === b) {
                event.preventDefault();
                a.focus();
            }
        };
        const siblings = Array.from(document.body.children).filter((node): node is HTMLElement => node instanceof HTMLElement && !node.classList.contains('service-modal-layer'));
        const previousInert = siblings.map(node => node.inert);
        siblings.forEach(node => { node.inert = true; });
        document.addEventListener('keydown', key);
        return () => { document.body.style.overflow = previous; siblings.forEach((node, index) => { node.inert = previousInert[index]; }); document.removeEventListener('keydown', key); returnFocus.current?.focus({ preventScroll: true }); };
    }, [selected]);
    return <section id={sectionId} className="section help flow-panel flow-help liquid-services" aria-labelledby="help-title">
  <picture><source media="(min-width:1001px)" srcSet={asset('media/liquid-projects/background.webp')}/><source media="(max-width:1000px)" srcSet={asset('media/liquid-services/mobile-background.png')}/><img className="services-composition" src={asset('media/liquid-services/background.webp')} alt={t("")} width={1670} height={942} loading="lazy" decoding="async"/></picture>
  <div className="services-heading container"><h2 id="help-title">{t("\u0423\u0441\u043B\u0443\u0433\u0438")}</h2><p><span className="services-subtitle-line">{t("\u0421\u043E\u0437\u0434\u0430\u044E \u0446\u0438\u0444\u0440\u043E\u0432\u044B\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u0431\u0438\u0437\u043D\u0435\u0441\u0430,")}</span>{t(' ')}<span className="services-subtitle-line">{t("\u0431\u0440\u0435\u043D\u0434\u043E\u0432 \u0438 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432")}</span></p></div>
  <div className="services-art">
   <div className="services-orbit-lines" aria-hidden="true"><span /><span /><span /></div>
   <span className="services-orbit-center" aria-hidden="true"/>
   <ul className="services-exhibits">
    {t(helpBlocks.map((block, index) => <li key={block.n} className={`service-exhibit service-exhibit--${index + 1}`} data-glowing={hovered === index} onClick={event => { if(window.innerWidth<=1000 && !(event.target as Element).closest('button')) open(index); }}>
     <button className="service-object" type="button" aria-label={t(`Подробнее: ${block.title}`)} aria-haspopup="dialog" onClick={() => open(index)} onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(index)} onBlur={() => setHovered(null)}><img className="service-icon" src={asset(`media/liquid-services/service-${index + 1}.webp`)} alt={t("")} loading="lazy" decoding="async"/></button>
     <button className="hero-channel service-glass" type="button" aria-haspopup="dialog" onClick={() => open(index)} onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(index)} onBlur={() => setHovered(null)}>{t(block.title)}</button>
    </li>))}
   </ul>
  </div>
  {t(service && createPortal(<div className="service-modal-layer" onClick={e => { if (e.target === e.currentTarget)
        setSelected(null); }}>
   <div className="service-pearl-panel" ref={panel} role="dialog" aria-modal="true" aria-labelledby="service-panel-title" aria-describedby="service-panel-description">
    <button className="service-panel-close" type="button" aria-label={t("Закрыть описание услуги")} onClick={() => setSelected(null)}>×</button>
    <span className="service-panel-number">{t(service.n)} / {t(service.category)}</span><h3 id="service-panel-title">{t(service.title)}</h3><p id="service-panel-description">{t(service.lead)}</p>
    <button className="button button-accent" type="button" onClick={() => { setSelected(null); requestAnimationFrame(() => scrollToSection('discuss')); }}>{t("\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442 ")}<span aria-hidden="true">↗</span></button>
   </div>
  </div>, document.body))}
 </section>;
}
