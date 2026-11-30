"use client";

import { useEffect, useRef, useState } from "react";
import {
  copy,
  profile,
  sectionIds,
  type Locale,
  type SectionId,
} from "@/content/portfolio";
import {
  paletteOptions,
  palettePath,
  type PaletteId,
} from "@/content/palettes";

export function Navigation({
  locale,
  palette,
}: {
  locale: Locale;
  palette: PaletteId;
}) {
  const labels = copy[locale];
  const other = locale === "pt" ? "en" : "pt";
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const paletteMenu = useRef<HTMLDetailsElement>(null);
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
      className="language-link mono"
      href={palettePath(other, palette, anchor)}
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
          aria-label={`${profile.name} · ${labels.nav.inicio}`}
        >
          <span className="brand-mark" aria-hidden="true">
            PM<span>.</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label={labels.navLabel}>
          {links()}
        </nav>
        <div className="header-controls">
          <details
            className="palette-menu"
            ref={paletteMenu}
            onToggle={(event) => {
              if (event.currentTarget.open && menu.current)
                menu.current.open = false;
            }}
            onKeyDown={(event) => {
              if (event.key !== "Escape" || !event.currentTarget.open) return;
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }}
          >
            <summary className="palette-trigger mono">
              <span className="palette-icon" aria-hidden="true" />
              {locale === "pt" ? "Paletas" : "Palettes"}
            </summary>
            <nav
              className="palette-options"
              aria-label={
                locale === "pt" ? "Paletas de cores" : "Color palettes"
              }
            >
              {paletteOptions.map(({ id, name }) => (
                <a
                  key={id}
                  href={palettePath(locale, id, anchor)}
                  aria-current={palette === id ? "true" : undefined}
                  onClick={() => {
                    if (paletteMenu.current) paletteMenu.current.open = false;
                  }}
                >
                  <span
                    className="palette-sample"
                    data-preview={id}
                    aria-hidden="true"
                  />
                  {name}
                </a>
              ))}
            </nav>
          </details>
          {languageLink}
          <details
            className="mobile-menu"
            ref={menu}
            onToggle={(event) => {
              if (event.currentTarget.open && paletteMenu.current)
                paletteMenu.current.open = false;
            }}
            onKeyDown={(event) => {
              if (event.key !== "Escape" || !event.currentTarget.open) return;
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }}
          >
            <summary className="mono">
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
