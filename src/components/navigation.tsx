"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  copy,
  paths,
  profile,
  sectionIds,
  withBase,
  type Locale,
  type SectionId,
} from "@/content/portfolio";

export function Navigation({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const other = locale === "pt" ? "en" : "pt";
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState<SectionId>("inicio");
  const [theme, setTheme] = useState("hero");
  const [anchor, setAnchor] = useState("inicio");

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id));
    const surfaces = Array.from(
      document.querySelectorAll<HTMLElement>("[data-surface]"),
    );
    let frame = 0;

    function update() {
      const headerHeight = header.current?.offsetHeight ?? 72;
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4;
      const current = sections.findLast(
        (section) =>
          section && section.getBoundingClientRect().top <= headerHeight + 40,
      );
      const surface = surfaces.findLast(
        (section) => section.getBoundingClientRect().top <= headerHeight + 2,
      );
      setActive(atEnd ? "contato" : ((current?.id ?? "inicio") as SectionId));
      setTheme(surface?.dataset.surface ?? "hero");
      setAnchor(atEnd ? "contato" : surface?.id || current?.id || "inicio");
      frame = 0;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const languageLink = (
    <a
      className="language-link"
      href={anchor === "inicio" ? paths[other] : `${paths[other]}#${anchor}`}
      hrefLang={copy[other].htmlLang}
      lang={copy[other].htmlLang}
      aria-label={other === "en" ? "View in English" : "Ver em português"}
    >
      <span aria-hidden="true" data-current={locale === "pt"}>
        PT
      </span>
      <span aria-hidden="true" className="language-slash">
        /
      </span>
      <span aria-hidden="true" data-current={locale === "en"}>
        EN
      </span>
    </a>
  );

  function links() {
    return sectionIds.map((id) => (
      <a
        key={id}
        href={`#${id}`}
        aria-current={active === id ? "location" : undefined}
        onClick={() => {
          if (menu.current) menu.current.open = false;
        }}
      >
        {labels.nav[id]}
      </a>
    ));
  }

  return (
    <header className="site-header" data-theme={theme} ref={header}>
      <div className="shell header-inner">
        <a
          className="brand"
          href="#inicio"
          aria-label={`${profile.name} — ${labels.backTop}`}
        >
          {/* mesmo SVG do favicon: a marca do navegador e a do site são uma só */}
          <Image
            className="brand-mark"
            src={withBase("/assets/icon.svg")}
            alt=""
            width={64}
            height={64}
            priority
          />
        </a>
        <nav className="desktop-nav" aria-label={labels.navLabel}>
          {links()}
        </nav>
        <div className="header-controls">
          {languageLink}
          <details
            className="mobile-menu"
            ref={menu}
            onKeyDown={(event) => {
              if (event.key !== "Escape" || !event.currentTarget.open) return;
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }}
          >
            <summary>
              {labels.menu}
              <span className="menu-icon" aria-hidden="true" />
            </summary>
            <nav className="mobile-nav" aria-label={labels.navLabel}>
              {links()}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
