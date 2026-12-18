import { t, useLanguage } from '../i18n/language';
import { Link, useParams } from "react-router-dom";
import { categoryLabel, findProject, nextProject, type ImageMedia, type SlotMedia, } from "../data/projects";
import { ContactLinks } from "../components/ContactLinks";
import { Gallery } from "../components/Gallery";
import { SiteFrame, Slot } from "../components/Media";
import { Seo } from "../components/Seo";
import { VideoPlayer } from "../components/VideoPlayer";
import { NotFoundPage } from "./NotFoundPage";
function isImage(item: ImageMedia | SlotMedia): item is ImageMedia {
    return item.kind === "image";
}
function isSlot(item: ImageMedia | SlotMedia): item is SlotMedia {
    return item.kind === "slot";
}
export function ProjectPage() {
    useLanguage();
    const { slug } = useParams();
    const project = findProject(slug);
    if (!project)
        return <NotFoundPage />;
    const next = nextProject(project.slug);
    const images = project.gallery.filter(isImage);
    const slots = project.gallery.filter(isSlot);
    return (<article className="page case">
      <Seo title={t(`${project.title} — NP.AI Prikolota`)} description={project.seoDescription}/>
      <div className="container">
        <p className="meta">
          <Link to="/projects">{t("\u041F\u0440\u043E\u0435\u043A\u0442\u044B")}</Link>
          {t(" · ")}
          {t(categoryLabel[project.category])}
          {t(project.isConcept ? " · Авторский концепт" : "")}
          {t(project.status === "draft" ? " · Черновик" : "")}
        </p>
        <h1>{t(project.title)}</h1>
        <p className="lead">{t(project.summary)}</p>
        {t(project.notice ? <p className="draft-note">{t(project.notice)}</p> : null)}

        {t(project.video ? <VideoPlayer video={project.video}/> : null)}
        {t(project.cover.kind === "site" ? (<div className="case-frames">
            <SiteFrame />
            <SiteFrame compact/>
          </div>) : null)}
        {t(project.cover.kind === "slot" && !project.video ? (<Slot title={t(project.cover.title)} file={project.cover.file} note={project.cover.note} ratio={project.coverRatio}/>) : null)}
        {t(project.cover.kind === "trio" ? (<div className="trio case-trio">
            <p>{t("\u0412\u0438\u0437\u0443\u0430\u043B")}</p>
            <p>{t("\u0412\u0438\u0434\u0435\u043E")}</p>
            <p>{t("\u0421\u0430\u0439\u0442")}</p>
            <span>{t("\u0414\u043B\u044F VESPER \u044D\u0442\u0438 \u0442\u0440\u0438 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0441\u043E\u0431\u0440\u0430\u043D\u044B")}</span>
          </div>) : null)}

        <div className="case-grid">
          <section>
            <h2>{t("\u0417\u0430\u0434\u0430\u0447\u0430")}</h2>
            <p>{t(project.task)}</p>
          </section>
          <section>
            <h2>{t("\u0418\u0434\u0435\u044F")}</h2>
            <p>{t(project.idea)}</p>
          </section>
          <section>
            <h2>{t("\u0427\u0442\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u043E")}</h2>
            {t(project.deliverables.length > 0 ? (<ul>
                {t(project.deliverables.map((item) => (<li key={item}>{t(item)}</li>)))}
              </ul>) : (<p>{t("\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u044D\u0442\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B \u0435\u0449\u0451 \u043D\u0435 \u0441\u043E\u0431\u0440\u0430\u043D\u044B. \u041D\u0438\u0436\u0435 \u0441\u043F\u0438\u0441\u043E\u043A \u0444\u0430\u0439\u043B\u043E\u0432, \u043A\u043E\u0442\u043E\u0440\u044B\u043C\u0438 \u0438\u0445 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C.")}</p>))}
          </section>
        </div>

        {t(project.structure ? (<section className="case-block">
            <h2>{t("\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430")}</h2>
            <ol>
              {t(project.structure.map((item) => (<li key={item}>{t(item)}</li>)))}
            </ol>
            {t(project.demoUrl ? (<p>
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">{t(" \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u0435\u043C\u043E\u0441\u0430\u0439\u0442 ")}</a>
              </p>) : (<p>{t("\u0420\u0430\u0431\u043E\u0447\u0435\u0439 \u0434\u0435\u043C\u043E\u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0435\u0442: \u0441\u0430\u0439\u0442 \u0435\u0449\u0451 \u043D\u0435 \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D.")}</p>))}
          </section>) : null)}

        {t(images.length > 0 ? (<section className="case-block">
            <h2>{t("\u0413\u0430\u043B\u0435\u0440\u0435\u044F")}</h2>
            <Gallery images={images}/>
          </section>) : null)}

        {t(slots.length > 0 ? (<section className="case-block">
            <h2>{t("\u041A\u0430\u0434\u0440\u044B, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0435\u0449\u0451 \u043D\u0443\u0436\u043D\u044B")}</h2>
            <div className="slot-grid">
              {t(slots.map((slot) => (<Slot key={slot.file} title={t(slot.title)} file={slot.file} note={slot.note} ratio={`${slot.width} / ${slot.height}`}/>)))}
            </div>
          </section>) : null)}

        <section className="case-block">
          <h2>{t("\u0424\u043E\u0440\u043C\u0430\u0442\u044B")}</h2>
          <ul>
            {t(project.formats.map((item) => (<li key={item}>{t(item)}</li>)))}
          </ul>
        </section>

        {t(project.missing.length > 0 ? (<section className="case-block">
            <h2>{t("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u044E\u0449\u0438\u0435 \u0444\u0430\u0439\u043B\u044B")}</h2>
            <ul className="missing">
              {t(project.missing.map((item) => (<li key={item}>{t(item)}</li>)))}
            </ul>
          </section>) : null)}

        <ContactLinks />

        {t(next ? (<p className="next-project">
            <Link to={`/projects/${next.slug}`}>{t("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043F\u0440\u043E\u0435\u043A\u0442: ")}{t(next.title)}</Link>
          </p>) : null)}
      </div>
    </article>);
}
