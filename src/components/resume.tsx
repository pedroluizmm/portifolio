import {
  copy,
  experiences,
  expertise,
  paths,
  profile,
  resumePaths,
  type Locale,
} from "@/content/portfolio";
import { PrintButton } from "./motion";

export function Resume({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const other = locale === "pt" ? "en" : "pt";

  return (
    <main className="resume light-section">
      <div className="resume-sheet">
        <nav className="resume-tools mono" aria-label={labels.navLabel}>
          <a href={paths[locale]}>{labels.portfolio}</a>
          <a
            href={resumePaths[other]}
            hrefLang={copy[other].htmlLang}
            lang={copy[other].htmlLang}
          >
            {other === "en" ? "English" : "Português"}
          </a>
          <PrintButton label={labels.resumePrint} />
        </nav>
        <header className="resume-head">
          <h1>{profile.fullName}</h1>
          <p className="resume-role">{profile.title}</p>
          <address>
            <span>{profile.location[locale]}</span>
            <a href={`mailto:${profile.contact.email}`}>
              {profile.contact.email}
            </a>
            <a href={profile.contact.whatsapp.href}>
              {profile.contact.whatsapp.display}
            </a>
            <a href={profile.contact.linkedin}>LinkedIn</a>
            <a href={profile.contact.github}>GitHub</a>
          </address>
        </header>
        <section className="resume-section" aria-labelledby="resume-about">
          <h2 id="resume-about">{labels.aboutTitle}</h2>
          <div>
            {labels.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
        <section className="resume-section" aria-labelledby="resume-experience">
          <h2 id="resume-experience">{labels.experienceLabel}</h2>
          <div className="resume-entries">
            {experiences.map((experience) => (
              <article key={experience.company}>
                <h3>{experience.company}</h3>
                <p>{experience.role[locale]}</p>
                <ul>
                  {experience.responsibilities[locale].map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section className="resume-section" aria-labelledby="resume-education">
          <h2 id="resume-education">{labels.education}</h2>
          <div>
            <h3>{profile.university}</h3>
            <p>
              {profile.degree[locale]} · {profile.educationStatus[locale]}
            </p>
          </div>
        </section>
        <section className="resume-section" aria-labelledby="resume-skills">
          <h2 id="resume-skills">{labels.skillsLabel}</h2>
          <dl className="resume-skills">
            {expertise.map((group) => (
              <div key={group.title[locale]}>
                <dt>{group.title[locale]}</dt>
                <dd>{group.skills[locale]}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
