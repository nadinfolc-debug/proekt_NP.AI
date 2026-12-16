import childrenPhotos from './children-photos.json';
import familyPhotos from './family-photos.json';
import individualPhotos from './individual-photos.json';
import businessPhotos from './business-photos.json';
import socialPhotos from './social-photos.json';
import marketplacePhotos from './marketplace-photos.json';
import cosmeticsPhotos from './cosmetics-photos.json';
import {useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';
import {asset} from '../../lib/asset';
import './aroma-gallery.css';
const aromaPhotos=[{id:5,name:'ORIGINAL'},{id:0,name:'ROYAL LUXURY'},{id:1,name:'BOTANICAL'},{id:2,name:'SURREALISM'},{id:3,name:'THE ESSENCE OF SCENT'},{id:4,name:'FIRE & GOLD'}];
const directions=['Коммерческий AI-контент','Персональные AI-фотосессии'];
const tabs=['Парфюмерия','Косметика','Украшения','Товары для бизнеса'];
const personalTabs=['Деловые','Индивидуальные','Парные и семейные','Детские'];
export function AromaGallery(){
 const [direction,setDirection]=useState(directions[0]),[tab,setTab]=useState(tabs[0]),[index,setIndex]=useState(0);
 const [personalTab,setPersonalTab]=useState(personalTabs[0]);
 const personal=direction===directions[1];
 const individual=personal&&personalTab===personalTabs[1];
 const family=personal&&personalTab===personalTabs[2];
 const children=personal&&personalTab===personalTabs[3];
 const [marketplace,setMarketplace]=useState(false);
 const [social,setSocial]=useState(false);
 const socialCover=useRef<HTMLButtonElement>(null);
 const marketCover=useRef<HTMLButtonElement>(null);
 const dialog=useRef<HTMLDialogElement>(null),touch=useRef<{x:number;y:number}|null>(null),reduced=useReducedMotion();
 const cosmetic=!personal&&tab===tabs[1],harly=!personal&&tab===tabs[3];
 const photos: {id:number;name:string;width?:number;height?:number}[]=personal?(children?childrenPhotos:family?familyPhotos:individual?individualPhotos:businessPhotos):harly&&social?socialPhotos:harly&&marketplace?marketplacePhotos:harly?[{id:0,name:'Предметная AI-фотосъёмка.'},{id:1,name:'Lifestyle-фотосъёмка.'}]:cosmetic?cosmeticsPhotos:aromaPhotos;
 const title=children?'Маленькие чудеса':family?'История чувств':individual?'Искусство быть собой':personal?'Характер и статус':harly?'Бренд в деталях':cosmetic?'Эстетика красоты':'Искусство аромата';
 const subtitle=children?'Детские AI-фотосессии':family?'Парные и семейные AI-фотосессии':individual?'Индивидуальные AI-фотосессии':personal?'Деловые AI-фотосессии':harly?'HARLY · Комплексный рекламный контент':cosmetic?'Косметика · Предметная AI-фотосъёмка':'Парфюмерия · Предметная AI-фотосъёмка';
 const description=children?'Создаю волшебные детские фотоистории, наполненные теплом, фантазией и атмосферой сказки. Любимые персонажи, удивительные миры, праздничные и сезонные образы — воплощаю детские мечты в фотографиях.':family?'Создаю романтические и семейные фотоистории, передающие нежность, близость и тепло отношений. От атмосферных Love Story до уютных семейных портретов в уникальных образах и локациях.':individual?'Создаю уникальные образы, раскрывающие индивидуальность, характер и настроение. От естественных портретов и стильных fashion-образов до фантазийных миров — без ограничений привычной фотосъёмки.':personal?'Создаю выразительные деловые портреты, подчёркивающие индивидуальность, профессионализм и уверенность. Для личного бренда, профессиональных профилей, сайтов и социальных сетей.':harly?'Комплексное визуальное решение для бренда: от предметной AI-фотосъёмки и оформления карточек товаров до создания рекламного персонажа и видеоролика.':cosmetic?'Серия рекламных изображений, подчёркивающих текстуру, цвет, особенности продукта и индивидуальность бренда.':'Серия рекламных изображений, раскрывающих характер аромата через свет, фактуры, цвет и атмосферу роскоши.';
 const src=(id:number)=>asset(`media/liquid-projects/${personal?(children?'personal-children':family?'personal-family':individual?'personal-individual':'personal-business'):harly?(social?'harly-social':marketplace?'harly-marketplace':'harly'):cosmetic?'cosmetics':'aroma'}/${id}.webp`);
 const step=(delta:number)=>setIndex(i=>(i+delta+photos.length)%photos.length);
 function show(i:number){setIndex(i);dialog.current?.showModal();}
 function close(){if(document.fullscreenElement===dialog.current)void document.exitFullscreen();dialog.current?.close();}
 useEffect(()=>()=>{dialog.current?.close();},[]);
 return <div className="aroma-gallery">
 <div className="aroma-tabs" role="group" aria-label="Направления AI-фото">{directions.map(value=><button key={value} className="hero-channel aroma-tab" aria-pressed={direction===value} onClick={()=>{setIndex(0);setDirection(value);}}>{direction===value&&<motion.span className="aroma-active" layoutId="photo-direction" transition={{duration:reduced?0:.35}}/>}<span>{value}</span></button>)}</div>
 {direction===directions[0]&&<div className="aroma-tabs" role="group" aria-label="Коммерческий AI-контент">{tabs.map(value=><button key={value} className="hero-channel aroma-tab" aria-pressed={tab===value} onClick={()=>{setIndex(0);setMarketplace(false);setSocial(false);setTab(value);}}>{tab===value&&<motion.span className="aroma-active" layoutId="photo-tab" transition={{duration:reduced?0:.35}}/>}<span>{value}</span></button>)}</div>}
 {personal&&<div className="aroma-tabs" role="group" aria-label="Персональные AI-фотосессии">{personalTabs.map(value=><button key={value} className="hero-channel aroma-tab" aria-pressed={personalTab===value} onClick={()=>{setIndex(0);setPersonalTab(value);}}>{personalTab===value&&<motion.span className="aroma-active" layoutId="personal-photo-tab" transition={{duration:reduced?0:.35}}/>}<span>{value}</span></button>)}</div>}
 <AnimatePresence mode="wait" initial={false}><motion.div key={direction+tab+marketplace+social+personalTab} initial={{opacity:0,scale:reduced?1:.98}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:reduced?1:.98}} transition={{duration:reduced?0:.25}}>
 {(personal?personalTab===personalTabs[0]||individual||family||children:tab===tabs[0]||cosmetic||harly)?<>
 <header className="aroma-intro"><h4>{title}</h4><p>{subtitle}</p><p>{description}</p></header>
 {harly&&(marketplace||social)&&<><button className="hero-channel" onClick={()=>{setIndex(0);setMarketplace(false);setSocial(false);requestAnimationFrame(()=>(social?socialCover:marketCover).current?.focus({preventScroll:true}));}}>← Назад к HARLY</button><h4 className="marketplace-heading">{social?'Социальные сети':'Маркетплейсы'}</h4></>}
 <div className={`aroma-grid${harly&&!marketplace&&!social?' harly-grid':''}`}>{photos.map((photo,i)=><button key={photo.id} onClick={()=>show(i)} aria-label={`Открыть фото ${i+1}: ${photo.name}`}><img src={src(photo.id)} alt={`${title} — ${photo.name}`} loading="lazy" decoding="async" width={photo.width??1672} height={photo.height??941}/><span className="aroma-caption">{title}</span>{harly&&!marketplace&&!social&&<span className="harly-label">{photo.name}</span>}</button>)}</div>
 {harly&&!marketplace&&!social&&<div className="harly-second-row"><button ref={marketCover} className="marketplace-card" onClick={()=>{setIndex(0);setMarketplace(true);}} aria-label="Открыть галерею Маркетплейсы"><img src={asset('media/liquid-projects/harly-marketplace/0.webp')} alt="HARLY — рекламный визуал с девушкой, питомцами и персонажем" loading="lazy"/><span><strong>Маркетплейсы ↗</strong><span>Дизайн карточек товаров и рекламная инфографика.</span></span></button><button ref={socialCover} className="marketplace-card" onClick={()=>{setIndex(0);setSocial(true);}} aria-label="Открыть галерею Социальные сети"><img src={asset('media/liquid-projects/harly-social/1.webp')} alt="HARLY — девушка с продуктом и рекламный персонаж" loading="lazy"/><span><strong>Социальные сети ↗</strong><span>Серия рекламных креативов с оригинальным персонажем.</span></span></button></div>}
 </>:<p className="aroma-empty" role="status">Работы этого направления скоро появятся.</p>}
 </motion.div></AnimatePresence>
 <dialog ref={dialog} className="aroma-lightbox" aria-label={`${title} — просмотр фотографий`} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1);}if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}}}>
 <div className="aroma-tools"><button onClick={close}>Закрыть ×</button><button onClick={()=>{if(document.fullscreenElement)void document.exitFullscreen();else void dialog.current?.requestFullscreen();}}>Полный экран ⛶</button></div>
 <img src={src(photos[index].id)} alt={photos[index].name} onTouchStart={e=>{touch.current={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};}} onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current.x,dy=e.changedTouches[0].clientY-touch.current.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1);touch.current=null;}}/>
 <div className="aroma-tools"><button aria-label="Предыдущее фото" onClick={()=>step(-1)}>←</button><span aria-live="polite">{index+1} / {photos.length}</span><button aria-label="Следующее фото" onClick={()=>step(1)}>→</button></div>
 </dialog></div>;
}
