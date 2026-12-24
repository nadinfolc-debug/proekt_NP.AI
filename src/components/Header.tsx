import { t, useLanguage } from '../i18n/language';
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { navItems, socialLinks } from "../data/contacts";
import { scrollToSection, type ScrollState } from "../lib/scroll";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
export function Header() {
    useLanguage();
    const location = useLocation();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mobileHidden, setMobileHidden] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("");
    const buttonRef = useRef<HTMLButtonElement>(null);
    const navigationUntilRef = useRef(0);
    useEffect(() => {
        const header = document.getElementById('site-header');
        if (!header) return;
        const bar = header.querySelector<HTMLElement>('.header-bar') ?? header;
        const measure = () => document.documentElement.style.setProperty('--actual-header', `${(window.innerWidth <= 1000 ? bar : header).getBoundingClientRect().height}px`);
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(header);
        observer.observe(bar);
        return () => { observer.disconnect(); document.documentElement.style.removeProperty('--actual-header'); };
    }, []);
    useEffect(() => {
        setOpen(false);
    }, [location.pathname, location.key]);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    useEffect(() => {
        if (location.pathname !== "/") {
            setActiveSection("");
            return;
        }
        const sections = navItems
            .map((item) => document.getElementById(item.section))
            .filter((node): node is HTMLElement => Boolean(node));
        const syncActive = () => {
            const marker = window.scrollY + window.innerHeight * 0.28;
            let current = sections[0]?.id || "";
            for (const section of sections) {
                if (section.offsetTop <= marker)
                    current = section.id;
            }
            setActiveSection(current);
        };
        syncActive();
        window.addEventListener("scroll", syncActive, { passive: true });
        return () => window.removeEventListener("scroll", syncActive);
    }, [location.pathname]);
    useEffect(() => {
        const media = window.matchMedia("(min-width: 1001px)");
        const onChange = () => {
            if (media.matches)
                setOpen(false);
        };
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, []);
    useEffect(() => {
        if (!open)
            return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                setOpen(false);
                buttonRef.current?.focus();
                return;
            }
            if (event.key !== "Tab")
                return;
            const header = document.getElementById("site-header");
            const panel = document.getElementById("mobile-nav");
            if (!header || !panel)
                return;
            const items = [
                ...header.querySelectorAll<HTMLElement>("a, button"),
                ...panel.querySelectorAll<HTMLElement>("a, button"),
            ];
            const first = items[0];
            const last = items[items.length - 1];
            if (!first || !last)
                return;
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            }
            else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKey);
        document.querySelector<HTMLElement>("#mobile-nav a")?.focus();
        return () => {
            document.body.style.overflow = previous;
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);
    const goToSection = (event: MouseEvent<HTMLAnchorElement>, section: string) => {
        if (location.pathname === "/") {
            event.preventDefault();
            setOpen(false);
            scrollToSection(section);
            return;
        }
        event.preventDefault();
        setOpen(false);
        navigate("/", { state: { scrollTo: section } satisfies ScrollState });
    };
    useEffect(() => {
        const media = window.matchMedia('(max-width:1000px)');
        let anchor = Math.max(0, window.scrollY);

        const onNavigation = () => { navigationUntilRef.current = performance.now() + 1500; setMobileHidden(false); };
        const onManualScroll = () => { navigationUntilRef.current = 0; };
        const reset = () => { anchor = Math.max(0, window.scrollY); setMobileHidden(false); };
        const onScroll = () => {
            const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
            if (!media.matches || open || performance.now() < navigationUntilRef.current || y < 24 || (document.activeElement?.matches(':focus-visible') && document.getElementById('site-header')?.contains(document.activeElement))) {
                anchor = y;
                setMobileHidden(false);
                return;
            }
            if (Math.abs(y - anchor) < 10) return;
            setMobileHidden(y > anchor);
            anchor = y;
        };
        reset();
        window.addEventListener('scroll', onScroll, { passive:true });
        media.addEventListener('change', reset);
        window.addEventListener('site:section-navigation', onNavigation);
        window.addEventListener('touchstart', onManualScroll, {passive:true});
        window.addEventListener('wheel', onManualScroll, {passive:true});
        return () => {
            window.removeEventListener('scroll', onScroll);
            media.removeEventListener('change', reset);
            window.removeEventListener('site:section-navigation', onNavigation);
            window.removeEventListener('touchstart', onManualScroll);
            window.removeEventListener('wheel', onManualScroll);
        };
    }, [open, location.key]);
    const solid = open || scrolled || location.pathname !== "/";
    const overHero = location.pathname === "/" && !scrolled && !open;
    return (<header id="site-header" className={[
            "header",
            solid ? "is-solid" : "",
            overHero ? "is-over-hero" : "",
            open ? "is-menu-open" : "",
            mobileHidden && !open ? "is-mobile-hidden" : "",
        ]
            .filter(Boolean)
            .join(" ")}>
      <div className="header-bar">
        <Link className="logo" to="/" aria-label={t("NP.AI Prikolota, на главную")} onClick={(event) => {
            if (location.pathname === "/") {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        }}>
          <span className="logo-main">NP.AI</span>
          <span className="logo-sub">Prikolota</span>
        </Link>
        <nav className="nav-desktop" aria-label={t("Разделы")}>
          {t(navItems.map((item) => (<Link key={item.section} to={import.meta.env.SSR ? `/#${item.section}` : "/"} aria-current={activeSection === item.section ? "page" : undefined} onClick={(event) => goToSection(event, item.section)}>
              {t(item.label)}
            </Link>)))}
        </nav>
        <div className="header-contacts">
          <ThemeToggle />
          <LanguageToggle />
        </div>
        <button ref={buttonRef} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
          {t(open ? "Закрыть" : "Меню")}
        </button>
      </div>
      {t(open ? (<div id="mobile-nav" className="nav-panel" role="dialog" aria-modal="true" aria-label={t("Меню")}>
          <nav aria-label={t("Разделы")}>
            {t(navItems
        .filter((item) => item.section !== "discuss")
        .map((item) => (<Link key={item.section} to="/" onClick={(event) => goToSection(event, item.section)}>
                  {t(item.label)}
                </Link>)))}
            <Link className="nav-panel-social" to="/" onClick={(event) => goToSection(event, "discuss")}>{t(" \u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442 ")}</Link>
            <a className="nav-panel-social" href={socialLinks.telegram.href} target="_blank" rel="noreferrer">
              {t(socialLinks.telegram.label)}
            </a>
            {t(socialLinks.vk.href ? (<a className="nav-panel-social" href={socialLinks.vk.href} target="_blank" rel="noreferrer">
                {t(socialLinks.vk.label)}
              </a>) : null)}
            {t(socialLinks.max.href ? (<a className="nav-panel-social" href={socialLinks.max.href} target="_blank" rel="noreferrer">
                {t(socialLinks.max.label)}
              </a>) : null)}
            <div className="nav-panel-theme">
              <ThemeToggle />
              <span>{t("\u0422\u0435\u043C\u0430")}</span>
            </div>
          </nav>
        </div>) : null)}
    </header>);
}




