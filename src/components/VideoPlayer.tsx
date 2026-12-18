import { t, useLanguage } from '../i18n/language';
import { useEffect, useRef, useState } from "react";
import type { VideoMedia } from "../data/projects";
import { Picture } from "./Media";
export function VideoPlayer({ video }: {
    video: VideoMedia;
}) {
    useLanguage();
    const [active, setActive] = useState(false);
    const ref = useRef<HTMLVideoElement>(null);
    useEffect(() => {
        const node = ref.current;
        if (!node || !active)
            return;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry?.isIntersecting && !node.paused)
                node.pause();
        }, { threshold: 0.25 });
        observer.observe(node);
        return () => observer.disconnect();
    }, [active]);
    if (!active) {
        return (<button type="button" className="video-launch" onClick={() => setActive(true)}>
        <Picture image={{
                kind: "image",
                webp: video.posterWebp,
                jpg: video.posterJpg,
                width: video.width,
                height: video.height,
                alt: "",
            }} priority/>
        <span>{t("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u043E\u043B\u0438\u043A")}</span>
      </button>);
    }
    return (<div className="video-shell">
      <video ref={ref} src={video.src} poster={video.posterJpg} width={video.width} height={video.height} controls playsInline muted autoPlay preload="none" aria-label={t(video.label)}/>
      <p className="video-note">{t("\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D. \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0435\u0433\u043E \u0432 \u043F\u043B\u0435\u0435\u0440\u0435, \u0435\u0441\u043B\u0438 \u043D\u0443\u0436\u043D\u043E.")}</p>
    </div>);
}
