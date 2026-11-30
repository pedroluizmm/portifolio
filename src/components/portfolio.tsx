import Image from "next/image";
import type { CSSProperties } from "react";
import {
  contacts,
  copy,
  experiences,
  expertise,
  profile,
  resumePaths,
  type Locale,
} from "@/content/portfolio";
import { ScrollMotion } from "./motion";
import { Navigation } from "./navigation";

function SectionLabel({ children }: { children: string }) {
  return <p className="section-label mono">{children}</p>;
}

function ResumeLink({ locale }: { locale: Locale }) {
  return (
    <a href={profile.resume[locale] ?? resumePaths[locale]}>
      {copy[locale].resume}
    </a>
  );
}

export function Portfolio({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const portrait = profile.portrait;
  const portraitSrcSet = portrait.variants
    ? [...portrait.variants, portrait]
        .map(({ src, width }) => `${src} ${width}w`)
        .join(", ")
    : undefined;
  const [givenName, ...familyName] = profile.name.split(" ");
  const [profession, specialization] = profile.title.split(" & ");

  return (
    <div className="portfolio">
      <a className="skip-link" href="#conteudo">
        {labels.skip}
      </a>
      <Navigation locale={locale} />
      <ScrollMotion />
      <main id="conteudo" tabIndex={-1}>
        <section
          className="hero"
          id="inicio"
          data-surface="hero"
          aria-labelledby="hero-title"
          tabIndex={-1}
        >
          <div className="shell hero-layout">
            <div className="hero-stage hero-stage--portrait">
              <div className="hero-content">
                <SectionLabel>{labels.portfolio}</SectionLabel>
                <h1 id="hero-title" className="hero-title">
                  <span className="hero-line">
                    <span>{givenName}</span>
                  </span>{" "}
                  <span className="hero-line">
                    <span>
                      {familyName.join(" ")}
                      <b aria-hidden="true">.</b>
                    </span>
                  </span>
                </h1>
                <p className="hero-role">
                  {profession}
                  <br />
                  &amp; {specialization}.
                </p>
                <div className="hero-links mono">
                  <a href={profile.contact.linkedin}>LinkedIn</a>
                  <a href={profile.contact.github}>GitHub</a>
                  <ResumeLink locale={locale} />
                </div>
              </div>
              <figure className="hero-portrait">
                <picture>
                  {portraitSrcSet && (
                    <source
                      srcSet={portraitSrcSet}
                      sizes="(max-width: 760px) min(68vw, 22rem), (max-width: 900px) and (min-height: 850px) and (orientation: portrait) min(46vw, 23rem), (max-width: 1050px) 45vw, min(38vw, 33.5rem)"
                    />
                  )}
                  <Image
                    className="hero-photo"
                    src={portrait.src}
                    alt={portrait.alt[locale]}
                    width={portrait.width}
                    height={portrait.height}
                    loading="eager"
                    fetchPriority="high"
                  />
                </picture>
              </figure>
            </div>
            <div className="hero-foot mono">
              <span className="hero-location">
                <span className="location-mark" aria-hidden="true" />
                {profile.city[locale]}
              </span>
              <a href="#sobre" className="hero-scroll">
                <span className="scroll-mark" aria-hidden="true" />
                {labels.aboutTitle}
              </a>
            </div>
          </div>
        </section>

        <section
          className="about"
          id="sobre"
          data-surface="about"
          aria-labelledby="about-title"
          tabIndex={-1}
        >
          <div className="shell section-pad about-grid">
            <h2 className="section-label mono about-label" id="about-title">
              {labels.aboutTitle}
            </h2>
            <div className="about-copy">
              <p className="about-lead display" data-reveal="text">
                {labels.aboutLead}
              </p>
              <div className="about-description">
                {labels.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="education">
              <h3 className="mono">{labels.education}</h3>
              <div>
                <p>{profile.degree[locale]}</p>
                <p>{profile.university}</p>
              </div>
              <div className="education-progress">
                <p className="mono">
                  <span>{profile.educationStatus[locale]}</span>
                  {profile.educationExpected && (
                    <span>
                      {labels.educationExpected} {profile.educationExpected}
                    </span>
                  )}
                </p>
                <span
                  className="education-track"
                  aria-hidden="true"
                  style={
                    {
                      "--progress": profile.educationProgress,
                    } as CSSProperties
                  }
                />
              </div>
            </div>
          </div>
        </section>

        <section
          className="experience"
          id="experiencia"
          data-surface="experience"
          aria-labelledby="experience-title"
          tabIndex={-1}
        >
          <div className="shell section-pad experience-inner" id="projetos">
            <SectionLabel>{labels.experienceLabel}</SectionLabel>
            <h2
              className="display section-title"
              id="experience-title"
              data-reveal="text"
            >
              {labels.experienceTitle}
            </h2>
            <ol className="experience-list">
              {experiences.map((experience) => (
                <li key={experience.id}>
                  <article
                    className="experience-entry"
                    id={experience.id}
                    aria-labelledby={`company-${experience.id}`}
                  >
                    <header className="experience-meta">
                      <h3
                        className="experience-company"
                        id={`company-${experience.id}`}
                      >
                        {experience.company}
                      </h3>
                      <p className="experience-role">
                        {experience.role[locale]}
                      </p>
                    </header>
                    <div className="experience-details">
                      <h4>{experience.project[locale]}</h4>
                      <p>{experience.summary[locale]}</p>
                      <ul>
                        {experience.responsibilities[locale].map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                      {experience.technologies && (
                        <p className="experience-technologies">
                          <span className="mono">{labels.technologies}</span>
                          {experience.technologies.join(", ")}
                        </p>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="skills"
          id="competencias"
          data-surface="skills"
          aria-labelledby="skills-title"
        >
          <div className="shell section-pad skills-grid">
            <div>
              <SectionLabel>{labels.skillsLabel}</SectionLabel>
              <h2
                className="display section-title"
                id="skills-title"
                data-reveal="text"
              >
                {labels.skillsTitle}
              </h2>
            </div>
            <dl className="skills-list">
              {expertise.map((group) => (
                <div key={group.title[locale]}>
                  <dt>{group.title[locale]}</dt>
                  <dd>{group.skills[locale]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <footer
        className="contact"
        id="contato"
        data-surface="contact"
        aria-labelledby="contact-title"
        tabIndex={-1}
      >
        <div className="shell section-pad contact-inner">
          <SectionLabel>{labels.contactLabel}</SectionLabel>
          <h2
            className="display contact-title"
            id="contact-title"
            data-reveal="text"
          >
            <span>{labels.contactTitle[0]}</span>{" "}
            <em>{labels.contactTitle[1]}</em>
          </h2>
          <a className="contact-email" href={`mailto:${profile.contact.email}`}>
            {profile.contact.email}
          </a>
          <a className="contact-phone" href={profile.contact.whatsapp.href}>
            <span className="mono">WhatsApp</span>
            {profile.contact.whatsapp.display}
          </a>
          <div className="contact-links mono">
            {contacts
              .filter(({ label }) => label !== "E-mail" && label !== "WhatsApp")
              .map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            <ResumeLink locale={locale} />
          </div>
          <div className="contact-foot mono">
            <span>{profile.name}</span>
            <span>{profile.location[locale]}</span>
            <a href="#inicio">{labels.backTop}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
