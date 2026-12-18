import { t, useLanguage } from '../../i18n/language';
import * as React from "react";
import gsap from "gsap";
/*
 * Tumble Deck Showcase — stack of content cards on edge; scroll/drag tips the
 * front card flat, then the deck advances. Pure CSS 3D + one driving number.
 */
export type TumbleCard = {
    src: string;
    alt?: string;
    n?: string;
    category?: string;
    title?: string;
    lead?: string;
};
export type TumbleDeckShowcaseProps = {
    cards: TumbleCard[];
    /** Any CSS length. Default 100svh. */
    height?: number | string;
    /** Card width ÷ height. */
    aspect?: number;
    /** Wheel / trackpad travel (px) that tips one card. */
    scrollPerCard?: number;
    /** How many upright cards show behind the front one. */
    depth?: number;
    background?: string;
    className?: string;
    style?: React.CSSProperties;
    ariaLabel?: string;
};
type SlotParts = {
    img: HTMLImageElement | null;
    meta: HTMLElement | null;
    title: HTMLElement | null;
    lead: HTMLElement | null;
};
// #region pose
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** Euclidean modulo: card k of an endless deck shows image wrap(k, n). */
export const wrap = (k: number, n: number) => (n ? ((k % n) + n) % n : 0);
/**
 * Hinge angle (deg, CSS rotateX) of a card `t` of the way through its fall.
 * 0 stands upright, -90 lies flat towards the viewer.
 */
export function fallAngle(t: number): number {
    const u = clamp01(t);
    const land = 0.78;
    if (u <= land) {
        const k = u / land;
        return -90 * k * k * k;
    }
    const k = (u - land) / (1 - land);
    return -90 + 6 * Math.sin(Math.PI * k) * (1 - k);
}
/** How far the deck has slid forward, in card gaps, at deck position `pos`. */
export function deckAdvance(pos: number): number {
    const i = Math.floor(pos);
    const f = pos - i;
    const k = clamp01((f - 0.28) / 0.6);
    return i + k * k * (3 - 2 * k);
}
export type Pose = {
    angle: number;
    z: number;
    lift: number;
    opacity: number;
    flat: boolean;
};
/**
 * Pose of virtual card `k` when the deck is at `pos` (card k is at the front
 * when pos = k).
 */
export function cardPose(k: number, pos: number, depth: number): Pose {
    const t = pos - k;
    const lift = (k - Math.floor(pos) + 3) * 0.6;
    if (t >= 1) {
        return { angle: -90, z: 0, lift, opacity: t < 3 ? 1 : 0, flat: true };
    }
    if (t > 0)
        return { angle: fallAngle(t), z: 0, lift, opacity: 1, flat: false };
    const rel = k - deckAdvance(pos);
    const opacity = clamp01(depth + 1 - rel);
    return { angle: 0, z: -Math.max(rel, 0), lift: 0, opacity, flat: false };
}
// #endregion
function fillSlot(parts: SlotParts, card: TumbleCard) {
    if (parts.img) {
        parts.img.src = card.src;
        parts.img.alt = card.alt ?? card.title ?? "";
    }
    if (parts.meta) {
        const n = card.n?.trim() ?? "";
        const category = card.category?.trim() ?? "";
        parts.meta.textContent = n && category ? `${n} / ${category}` : n || category;
        parts.meta.hidden = !parts.meta.textContent;
    }
    if (parts.title) {
        parts.title.textContent = card.title ?? "";
        parts.title.hidden = !card.title;
    }
    if (parts.lead) {
        parts.lead.textContent = card.lead ?? "";
        parts.lead.hidden = !card.lead;
    }
}
export default function TumbleDeckShowcase({ cards, height = "100svh", aspect = 0.78, scrollPerCard = 240, depth = 5, background = "transparent", className, style, ariaLabel = "Витрина работ", }: TumbleDeckShowcaseProps) {
    useLanguage();
    const rootRef = React.useRef<HTMLDivElement>(null);
    const sceneRef = React.useRef<HTMLDivElement>(null);
    const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
    const partsRefs = React.useRef<SlotParts[]>([]);
    const slotK = React.useRef<number[]>([]);
    const state = React.useRef({ pos: 0 });
    const geo = React.useRef({ h: 200, gap: 44 });
    const n = cards.length;
    const pool = n ? depth + 5 : 0;
    const paint = React.useCallback(() => {
        const { pos } = state.current;
        const { gap } = geo.current;
        const base = Math.floor(pos) - 2;
        cardRefs.current.forEach((el, j) => {
            const parts = partsRefs.current[j];
            if (!el || !parts || j >= pool)
                return;
            const k = base + wrap(j - base, pool);
            if (slotK.current[j] !== k) {
                slotK.current[j] = k;
                fillSlot(parts, cards[wrap(k, n)]);
            }
            const p = cardPose(k, pos, depth);
            el.style.transform = `translate3d(0, ${-p.lift}px, ${p.z * gap}px) rotateX(${p.angle}deg)`;
            el.style.opacity = String(p.opacity);
            el.style.visibility = p.opacity > 0 ? "visible" : "hidden";
            const shade = p.flat ? 0.06 : (-p.angle / 90) * 0.06;
            el.style.setProperty("--td-shade", String(shade));
        });
    }, [depth, pool, cards, n]);
    React.useLayoutEffect(() => {
        slotK.current = [];
    }, [cards]);
    React.useLayoutEffect(() => {
        const root = rootRef.current;
        const scene = sceneRef.current;
        if (!root || !scene)
            return;
        const fit = () => {
            const W0 = root.clientWidth;
            const H0 = root.clientHeight;
            const wFrac = W0 < 420 ? 0.82 : 0.42;
            const h = Math.max(120, Math.min((W0 * wFrac) / aspect, H0 * 0.78, 640));
            const w = h * aspect;
            const top = H0 / 2 - 0.58 * h;
            geo.current = { h, gap: 0.22 * h };
            scene.style.perspective = `${6.4 * h}px`;
            scene.style.perspectiveOrigin = `50% ${top - 1.55 * h}px`;
            root.style.setProperty("--td-w", `${w}px`);
            root.style.setProperty("--td-h", `${h}px`);
            root.style.setProperty("--td-top", `${top}px`);
            paint();
        };
        fit();
        const ro = new ResizeObserver(fit);
        ro.observe(root);
        return () => ro.disconnect();
    }, [aspect, paint]);
    const api = React.useRef<{
        step: (dir: 1 | -1) => void;
    }>({ step: () => { } });
    const dragged = React.useRef(false);
    React.useEffect(() => {
        const root = rootRef.current;
        if (!root || n === 0)
            return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const s = state.current;
        let target = s.pos;
        let running = false;
        let idle: ReturnType<typeof setTimeout> | undefined;
        let acc = 0;
        const follow = () => {
            const dt = gsap.ticker.deltaRatio(60) / 60;
            s.pos += (target - s.pos) * (1 - Math.exp(-dt * 9));
            if (Math.abs(target - s.pos) < 2e-3) {
                s.pos = target;
                gsap.ticker.remove(follow);
                running = false;
            }
            paint();
        };
        const push = (to: number) => {
            target = Math.max(Math.round(s.pos) - 3, Math.min(Math.round(s.pos) + 3, to));
            if (reduce) {
                s.pos = target;
                paint();
            }
            else if (!running) {
                running = true;
                gsap.ticker.add(follow);
            }
        };
        const settle = (bias = 0) => push(bias > 0 ? Math.floor(target + 0.7) : bias < 0 ? Math.ceil(target - 0.7) : Math.round(target));
        api.current.step = (dir) => push(Math.round(target) + dir);
        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? root.clientHeight : 1;
            const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * scale;
            if (reduce) {
                acc += d;
                while (Math.abs(acc) >= scrollPerCard) {
                    const dir = Math.sign(acc);
                    acc -= dir * scrollPerCard;
                    push(target + dir);
                }
                return;
            }
            push(target + d / scrollPerCard);
            clearTimeout(idle);
            idle = setTimeout(() => settle(Math.sign(d)), 140);
        };
        let drag: {
            id: number;
            y: number;
            travel: number;
            last: number;
        } | null = null;
        const onDown = (e: PointerEvent) => {
            if (e.button !== 0)
                return;
            drag = { id: e.pointerId, y: e.clientY, travel: 0, last: 0 };
            dragged.current = false;
            clearTimeout(idle);
        };
        const onMove = (e: PointerEvent) => {
            if (!drag || e.pointerId !== drag.id)
                return;
            const dy = drag.y - e.clientY;
            drag.y = e.clientY;
            drag.travel += Math.abs(dy);
            if (dy)
                drag.last = Math.sign(dy);
            if (drag.travel > 6 && !dragged.current) {
                dragged.current = true;
                root.setPointerCapture(e.pointerId);
            }
            if (dragged.current && !reduce)
                push(target + dy / (geo.current.h * 1.1));
        };
        const onUp = (e: PointerEvent) => {
            if (!drag || e.pointerId !== drag.id)
                return;
            if (dragged.current) {
                if (reduce)
                    push(Math.round(target) + (drag.last || 0));
                else
                    settle(drag.last);
            }
            drag = null;
        };
        root.addEventListener("wheel", onWheel, { passive: false });
        root.addEventListener("pointerdown", onDown);
        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerup", onUp);
        root.addEventListener("pointercancel", onUp);
        paint();
        return () => {
            clearTimeout(idle);
            gsap.ticker.remove(follow);
            root.removeEventListener("wheel", onWheel);
            root.removeEventListener("pointerdown", onDown);
            root.removeEventListener("pointermove", onMove);
            root.removeEventListener("pointerup", onUp);
            root.removeEventListener("pointercancel", onUp);
        };
    }, [n, scrollPerCard, paint]);
    const onKey = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " " || e.key === "Enter") {
            e.preventDefault();
            api.current.step(1);
        }
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault();
            api.current.step(-1);
        }
    };
    return (<div ref={rootRef} role="region" aria-roledescription="carousel" aria-label={t(ariaLabel)} tabIndex={0} onKeyDown={onKey} onClick={() => {
            if (!dragged.current)
                api.current.step(1);
        }} className={["td-root", className].filter(Boolean).join(" ")} style={{ height, background, ...style }}>
      <style>{t(`
        .td-root {
          position: relative;
          width: 100%;
          touch-action: none;
          overflow: hidden;
          outline: none;
          user-select: none;
          -webkit-user-select: none;
        }
        .td-root:focus-visible {
          box-shadow: inset 0 0 0 2px var(--accent-strong, #6e66b8);
        }
        .td-scene {
          position: absolute;
          inset: 0;
          transform-style: preserve-3d;
        }
        .td-card {
          position: absolute;
          left: 50%;
          top: var(--td-top);
          width: var(--td-w);
          height: var(--td-h);
          margin-left: calc(var(--td-w) / -2);
          transform-origin: 50% 100%;
          transform-style: preserve-3d;
          backface-visibility: visible;
          will-change: transform;
          display: flex;
          flex-direction: column;
          border: 2px solid transparent;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          color: var(--text, #42464d);
          background:
            linear-gradient(var(--surface, #fff), var(--surface, #fff)) padding-box,
            var(--rim-gradient) border-box;
          box-shadow:
            0 18px 40px rgba(66, 70, 77, 0.16),
            var(--rim-glow, 0 0 22px color-mix(in srgb, #c9c2ff 22%, transparent));
        }
        .td-card-media {
          position: relative;
          flex: 0 0 48%;
          min-height: 0;
          overflow: hidden;
          background: color-mix(in srgb, var(--accent, #c9c2ff) 14%, var(--bg, #f8f7f4));
        }
        .td-card-media img {
          display: block;
          width: 100%;
          height: 100%;
          max-width: none;
          object-fit: cover;
          object-position: 50% 50%;
          pointer-events: none;
        }
        .td-card-body {
          flex: 1 1 auto;
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-height: 0;
          padding: 12px 14px 14px;
        }
        .td-card-meta {
          margin: 0;
          color: var(--accent-strong, #6e66b8);
          font-size: 0.68rem;
          font-weight: 650;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          line-height: 1.2;
        }
        .td-card-title {
          margin: 0;
          font-size: clamp(15px, 2.4vw, 18px);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.25;
        }
        .td-card-lead {
          margin: 0;
          color: var(--muted, #6d727a);
          font-size: clamp(12px, 1.8vw, 13.5px);
          line-height: 1.4;
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 5;
        }
        .td-card::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: #000;
          opacity: var(--td-shade, 0);
          border-radius: inherit;
        }
        @media (max-width: 560px) {
          .td-card-body {
            padding: 10px 12px 12px;
            gap: 4px;
          }
          .td-card-lead {
            -webkit-line-clamp: 4;
            font-size: 12px;
          }
        }
      `)}</style>
      <div ref={sceneRef} className="td-scene">
        {t(Array.from({ length: pool }, (_, j) => (<div key={j} ref={(el) => {
            cardRefs.current[j] = el;
        }} className="td-card">
            <div className="td-card-media">
              <img ref={(el) => {
            partsRefs.current[j] = {
                ...(partsRefs.current[j] ?? { img: null, meta: null, title: null, lead: null }),
                img: el,
            };
        }} alt={t("")} width={720} height={Math.round(720 * 0.72)} draggable={false} decoding="async"/>
            </div>
            <div className="td-card-body">
              <p className="td-card-meta" ref={(el) => {
            partsRefs.current[j] = {
                ...(partsRefs.current[j] ?? { img: null, meta: null, title: null, lead: null }),
                meta: el,
            };
        }}/>
              <h3 className="td-card-title" ref={(el) => {
            partsRefs.current[j] = {
                ...(partsRefs.current[j] ?? { img: null, meta: null, title: null, lead: null }),
                title: el,
            };
        }}/>
              <p className="td-card-lead" ref={(el) => {
            partsRefs.current[j] = {
                ...(partsRefs.current[j] ?? { img: null, meta: null, title: null, lead: null }),
                lead: el,
            };
        }}/>
            </div>
          </div>)))}
      </div>
      <span className="visually-hidden" aria-live="polite">
        {t(n)}{t(" \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u0443\u0441\u043B\u0443\u0433. \u041F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u0435, \u043F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435, \u043A\u043B\u0438\u043A\u043D\u0438\u0442\u0435 \u0438\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0438. ")}</span>
    </div>);
}
