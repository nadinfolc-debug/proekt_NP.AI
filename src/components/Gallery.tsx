import { t, useLanguage } from '../i18n/language';
import { useEffect, useId, useRef, useState } from "react";
import type { ImageMedia } from "../data/projects";
import { Picture } from "./Media";
export function Gallery({ images }: {
    images: ImageMedia[];
}) {
    useLanguage();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const [active, setActive] = useState<number | null>(null);
    const labelId = useId();
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog)
            return;
        const onClose = () => setActive(null);
        dialog.addEventListener("close", onClose);
        return () => dialog.removeEventListener("close", onClose);
    }, []);
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog)
            return;
        if (active === null) {
            if (dialog.open)
                dialog.close();
            return;
        }
        if (!dialog.open)
            dialog.showModal();
        closeRef.current?.focus();
    }, [active]);
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog)
            return;
        const onKey = (event: KeyboardEvent) => {
            if (!dialog.open || active === null)
                return;
            if (event.key === "ArrowRight") {
                event.preventDefault();
                setActive((value) => (value === null ? value : (value + 1) % images.length));
            }
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                setActive((value) => value === null ? value : (value - 1 + images.length) % images.length);
            }
        };
        dialog.addEventListener("keydown", onKey);
        return () => dialog.removeEventListener("keydown", onKey);
    }, [active, images.length]);
    const current = active === null ? images[0] : images[active];
    return (<>
      <ul className="gallery">
        {t(images.map((image, index) => (<li key={image.jpg}>
            <button type="button" onClick={() => setActive(index)}>
              <Picture image={image}/>
              <span className="visually-hidden">{t("\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C: ")}{t(image.alt)}</span>
            </button>
          </li>)))}
      </ul>
      <dialog ref={dialogRef} className="lightbox" aria-labelledby={labelId} onClick={(event) => {
            if (event.target === dialogRef.current)
                dialogRef.current?.close();
        }}>
        {t(current ? (<div className="lightbox-inner">
            <div className="lightbox-bar">
              <p id={labelId}>
                {t(active === null ? 1 : active + 1)} / {t(images.length)}
                <span className="visually-hidden">{t(". \u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u0432\u043B\u0435\u0432\u043E \u0438 \u0432\u043F\u0440\u0430\u0432\u043E \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0442 \u043A\u0430\u0434\u0440.")}</span>
              </p>
              <button ref={closeRef} type="button" onClick={() => dialogRef.current?.close()}>{t(" \u0417\u0430\u043A\u0440\u044B\u0442\u044C ")}</button>
            </div>
            <Picture image={current} priority/>
            <p>{t(current.alt)}</p>
            {t(images.length > 1 ? (<div className="lightbox-nav">
                <button type="button" onClick={() => setActive((value) => value === null ? 0 : (value - 1 + images.length) % images.length)}>{t(" \u041D\u0430\u0437\u0430\u0434 ")}</button>
                <button type="button" onClick={() => setActive((value) => (value === null ? 0 : (value + 1) % images.length))}>{t(" \u0414\u0430\u043B\u044C\u0448\u0435 ")}</button>
              </div>) : null)}
          </div>) : null)}
      </dialog>
    </>);
}
