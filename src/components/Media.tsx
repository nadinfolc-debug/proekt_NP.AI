import { t, useLanguage } from '../i18n/language';
import type { ReactNode } from "react";
import { SHOW_DRAFTS } from "../config";
import type { ImageMedia, Project } from "../data/projects";
type PictureProps = {
    image: ImageMedia;
    priority?: boolean;
    alt?: string;
};
export function Picture({ image, priority = false, alt }: PictureProps) {
    useLanguage();
    return (<picture>
      <source srcSet={image.webp} type="image/webp"/>
      <img src={image.jpg} alt={t(alt ?? image.alt)} width={image.width} height={image.height} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : "auto"}/>
    </picture>);
}
type SlotProps = {
    title: string;
    file: string;
    note: string;
    ratio: string;
    className?: string;
};
export function Slot({ title, file, note, ratio, className }: SlotProps) {
    useLanguage();
    return (<div className={className ? `slot ${className}` : "slot"} style={{ aspectRatio: ratio }}>
      <p className="slot-kicker">{t("\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B \u0433\u043E\u0442\u043E\u0432\u0438\u0442\u0441\u044F")}</p>
      <strong>{t(title)}</strong>
      <p>{t(note)}</p>
      {t(SHOW_DRAFTS ? <p className="slot-file">{t(file)}</p> : null)}
    </div>);
}
export function Cover({ cover, ratio, priority = false, }: {
    cover: Project["cover"];
    ratio: string;
    priority?: boolean;
}) {
    useLanguage();
    if (cover.kind === "image") {
        return (<div className="work-cover" style={{ aspectRatio: ratio }}>
        <Picture image={cover} priority={priority} alt={t("")}/>
      </div>);
    }
    if (cover.kind === "site") {
        return (<div className="work-cover work-cover-plain" style={{ aspectRatio: ratio }}>
        <SiteFrame />
      </div>);
    }
    if (cover.kind === "trio") {
        return (<div className="work-cover trio" style={{ aspectRatio: ratio }}>
        <p>{t("\u0412\u0438\u0437\u0443\u0430\u043B")}</p>
        <p>{t("\u0412\u0438\u0434\u0435\u043E")}</p>
        <p>{t("\u0421\u0430\u0439\u0442")}</p>
        <span>{t("\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0441\u0435\u0440\u0438\u0438 \u0433\u043E\u0442\u043E\u0432\u044F\u0442\u0441\u044F")}</span>
      </div>);
    }
    return <Slot title={t(cover.title)} file={cover.file} note={cover.note} ratio={ratio}/>;
}
export function SiteFrame({ compact = false }: {
    compact?: boolean;
}) {
    useLanguage();
    return (<div className={compact ? "browser browser-compact" : "browser"}>
      <div className="browser-top">
        <span />
        <span />
        <span />
        <p>{t("\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u043B\u0435\u043D\u0434\u0438\u043D\u0433\u0430")}</p>
      </div>
      <div className="browser-body">
        <p className="eyebrow">{t("\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u043A\u043E\u043D\u0446\u0435\u043F\u0442")}</p>
        <strong>VESPER</strong>
        <p>{t("\u041F\u0430\u0440\u0444\u044E\u043C. \u041E\u0431\u0440\u0430\u0437, \u043F\u0440\u043E\u0434\u0443\u043A\u0442 \u0438 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435.")}</p>
        <ol>
          <li>{t("\u041F\u0435\u0440\u0432\u044B\u0439 \u044D\u043A\u0440\u0430\u043D")}</li>
          <li>{t("\u041F\u0440\u043E\u0434\u0443\u043A\u0442")}</li>
          <li>{t("\u0421\u0435\u0440\u0438\u044F \u043A\u0430\u0434\u0440\u043E\u0432")}</li>
          <li>{t("\u041A\u043E\u043D\u0442\u0430\u043A\u0442")}</li>
        </ol>
      </div>
    </div>);
}
export function SectionIntro({ id, eyebrow, title, text, }: {
    id?: string;
    eyebrow?: string;
    title: string;
    text: string;
}) {
    useLanguage();
    const titleId = id ? `${id}-title` : undefined;
    return (<div className="section-intro">
      {t(eyebrow ? <p className="eyebrow">{t(eyebrow)}</p> : null)}
      <h2 id={titleId}>{t(title)}</h2>
      <p>{t(text)}</p>
    </div>);
}
export function DraftNote({ children }: {
    children: ReactNode;
}) {
    useLanguage();
    return <p className="draft-note">{t(children)}</p>;
}
