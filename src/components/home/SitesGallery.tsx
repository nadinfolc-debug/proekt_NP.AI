import {useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';
import screenshots from './previous-site-photos.json';
import {asset} from '../../lib/asset';

export function SitesGallery(){
 const dialog=useRef<HTMLDialogElement>(null),reduced=useReducedMotion();
 const [index,setIndex]=useState(0),[zoom,setZoom]=useState(false);
 const touch=useRef<{x:number;y:number}|null>(null);
 function show(){setIndex(0);setZoom(false);dialog.current?.showModal();}
 function step(delta:number){setZoom(false);setIndex(i=>(i+delta+screenshots.length)%screenshots.length);}
 function close(){if(document.fullscreenElement===dialog.current)void document.exitFullscreen();dialog.current?.close();}
 return <motion.div className="sites-gallery" initial={{opacity:0,scale:reduced?1:.98}} animate={{opacity:1,scale:1}} transition={{duration:reduced?0:.35}}>
  <div className="sites-project-grid">
   <article className="sites-project-card">
    <div className="sites-project-cover"><img src={asset('media/liquid-projects/sites/socvet.webp')} alt="Первый экран интернет-магазина Соцвет" width={1672} height={941} loading="lazy" decoding="async"/></div>
    <div className="sites-project-body"><h4>«Соцвет» — интернет-магазин авторской флористики</h4>
     <p>Демонстрационный проект интернет-магазина с индивидуальным дизайном, адаптивной вёрсткой, каталогом товаров, корзиной, оформлением заказов и личным кабинетом покупателя.</p>
     <p>Полный цикл разработки — от концепции и создания AI-визуала до реализации функциональности и запуска сайта.</p>
     <a className="hero-channel sites-project-action" href="https://nadinfolc-debug-socvet-bloom-bouquet-studio-9e26.twc1.net/" target="_blank" rel="noopener noreferrer">Посмотреть сайт <span aria-hidden="true">↗</span></a>
    </div>
   </article>
   <article className="sites-project-card">
    <button type="button" className="sites-project-cover sites-previous-cover" onClick={show} aria-label="Открыть галерею предыдущей версии сайта"><img src={asset('media/liquid-projects/sites/previous.webp')} alt="Предыдущая версия сайта NP.AI Prikolota" width={1672} height={941} loading="lazy" decoding="async"/></button>
    <div className="sites-project-body"><h4>NP.AI Prikolota — история редизайна</h4>
     <p>От идеи к новой цифровой реальности. Перед вами предыдущая версия моего сайта NP.AI Prikolota. А результат его полного редизайна вы видите прямо сейчас.</p>
     <p>Этот сайт — пример моих возможностей в дизайне, разработке и создании интерактивных цифровых решений.</p>
     <button className="hero-channel sites-project-action" onClick={show}>Предыдущая версия <span aria-hidden="true">↗</span></button>
    </div>
   </article>
  </div>
  <dialog ref={dialog} className="aroma-lightbox previous-site-lightbox" aria-label="Предыдущая версия NP.AI Prikolota — галерея" onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1);}if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}}}>
   <div className="aroma-tools"><button onClick={close}>Закрыть ×</button><button aria-pressed={zoom} onClick={()=>setZoom(v=>!v)}>{zoom?'Вписать в экран':'Исходный размер'}</button><button onClick={()=>{if(document.fullscreenElement)void document.exitFullscreen();else void dialog.current?.requestFullscreen();}}>Полный экран ⛶</button></div>
   <div className={`previous-site-stage${zoom?' is-zoomed':''}`} onTouchStart={e=>{touch.current={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};}} onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current.x,dy=e.changedTouches[0].clientY-touch.current.y;if(!zoom&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1);touch.current=null;}}>
    <AnimatePresence mode="wait" initial={false}><motion.img key={index} src={asset(`media/liquid-projects/sites/previous-originals/${screenshots[index].id}.png`)} alt={`Предыдущая версия NP.AI Prikolota — ${screenshots[index].name}`} width={screenshots[index].width} height={screenshots[index].height} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.18}}/></AnimatePresence>
   </div>
   <div className="aroma-tools"><button aria-label="Предыдущее изображение" onClick={()=>step(-1)}>←</button><span aria-live="polite">{index+1} / {screenshots.length} · {screenshots[index].name}</span><button aria-label="Следующее изображение" onClick={()=>step(1)}>→</button></div>
  </dialog>
 </motion.div>;
}
