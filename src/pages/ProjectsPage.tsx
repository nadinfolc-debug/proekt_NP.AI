import { t, useLanguage } from '../i18n/language';
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { PortfolioHandGallery } from "../components/PortfolioHandGallery";
import { ScrollReveal } from "../components/ScrollReveal";
import { SHOW_DRAFTS } from "../config";
import { categoryLabel, matchesFilter, visibleProjects, type Project } from "../data/projects";
import type { PortfolioKind } from "../data/portfolioWorks";
import { filters, projectsPageCopy, type FilterId } from "../data/site";
import { ContactLinks } from "../components/ContactLinks";
import { Cover } from "../components/Media";
import { Seo } from "../components/Seo";
type MediaFilter = "all" | PortfolioKind;
function isMediaFilter(value: string | null): value is MediaFilter {
    return value === "all" || value === "photo" || value === "video";
}
function isFilter(value: string | null): value is FilterId {
    return filters.some((item) => item.id === value);
}
const mediaFilters: {
    id: MediaFilter;
    label: string;
}[] = [
    { id: "all", label: "Все" },
    { id: "photo", label: "Фото" },
    { id: "video", label: "Видео" },
];
export function ProjectsPage() {
    useLanguage();
    const [params, setParams] = useSearchParams();
    const mediaParam = params.get("type");
    const media: MediaFilter = isMediaFilter(mediaParam) ? mediaParam : "all";
    const requested = params.get("filter");
    const filter: FilterId = isFilter(requested) ? requested : "all";
    const items = visibleProjects().filter((project) => matchesFilter(project, filter));
    const chooseMedia = (id: MediaFilter) => {
        const next = new URLSearchParams(params);
        if (id === "all")
            next.delete("type");
        else
            next.set("type", id);
        setParams(next);
    };
    const choose = (id: FilterId) => {
        const next = new URLSearchParams(params);
        if (id === "all")
            next.delete("filter");
        else
            next.set("filter", id);
        setParams(next);
    };
    return (<article className="page">
      <Seo title={t("Работы — NP.AI Prikolota")} description="Фото и видео NP.AI Prikolota в одном портфолио: косметика, аксессуары, lifestyle, стилизация и другие серии."/>
      <div className="container">
        <ScrollReveal stagger={90}>
          <p className="eyebrow">{t(projectsPageCopy.eyebrow)}</p>
          <h1>{t(projectsPageCopy.title)}</h1>
          <p className="lead">{t(projectsPageCopy.lead)}</p>
          <div className="filters" role="group" aria-label={t("Тип материала")}>
            {t(mediaFilters.map((item) => (<button key={item.id} type="button" aria-pressed={media === item.id} onClick={() => chooseMedia(item.id)}>
                {t(item.label)}
              </button>)))}
          </div>
        </ScrollReveal>
      </div>
      <div className="container">
        <ScrollReveal>
          <PortfolioHandGallery kind={media}/>
        </ScrollReveal>
      </div>
      <div className="container work-more">
        <ScrollReveal>
          <h2>{t(projectsPageCopy.more)}</h2>
          {t(SHOW_DRAFTS ? (<p className="draft-note">{t(" \u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440: \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u0438 \u0432\u0438\u0434\u043D\u044B \u0434\u043B\u044F \u0434\u043E\u0440\u0430\u0431\u043E\u0442\u043A\u0438. \u0412 \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0435 \u043D\u0435\u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B \u0441\u043A\u0440\u044B\u0442\u044B. ")}</p>) : null)}
          <div className="filters" role="group" aria-label={t("Фильтр проектов")}>
            {t(filters.map((item) => (<button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => choose(item.id)}>
                {t(item.label)}
              </button>)))}
          </div>
        </ScrollReveal>
        {t(items.length === 0 ? (<div className="empty">
            <p>{t("\u0412 \u044D\u0442\u043E\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u0434\u043B\u044F \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438.")}</p>
            <ContactLinks />
          </div>) : (<ScrollReveal className="work-grid" stagger={100}>
            {t(items.map((project, index) => (<ProjectCard key={project.id} project={project} feature={index === 0}/>)))}
          </ScrollReveal>))}
      </div>
    </article>);
}
export function VideosRedirect() {
    useLanguage();
    return <Navigate to="/projects?type=video" replace/>;
}
function ProjectCard({ project, feature }: {
    project: Project;
    feature: boolean;
}) {
    useLanguage();
    const layout = feature ? "feature" : project.category === "visual" ? "tall" : "wide";
    return (<article className={`work-card ${layout}`}>
      <Link to={`/projects/${project.slug}`}>
        <Cover cover={project.cover} ratio={feature ? "16 / 8" : project.coverRatio} priority={feature}/>
        <div className="work-copy">
          <p className="meta">
            {t(categoryLabel[project.category])}
            {t(project.isConcept ? " · Авторский концепт" : "")}
            {t(project.status === "draft" ? " · Черновик" : "")}
          </p>
          <h2>{t(project.title)}</h2>
          <p>{t(project.summary)}</p>
        </div>
      </Link>
    </article>);
}
