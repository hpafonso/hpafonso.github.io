import type { Metadata } from "next";
import { pageMetadata } from "@/content/site";
import type { Lang } from "@/content/i18n";
import { CV_URL, RESUME } from "@/content/resume";
import LevelSelect from "./LevelSelect";
import styles from "./resume.module.css";

export const resumeMetadata = (lang: Lang): Metadata =>
  pageMetadata({ lang, ...RESUME[lang].meta, path: "/resume/" });

export default function ResumePage({ lang }: { lang: Lang }) {
  const t = RESUME[lang];

  return (
    <main id="main" className={`page ${styles.resume}`}>
      <section className={styles.intro}>
        <div className={styles.introHeading}>
          <p className="kicker">{t.kicker}</p>
          <h1 className={styles.title}>{t.title}</h1>
        </div>
        <p className={styles.introText}>{t.intro}</p>
      </section>

      <LevelSelect lang={lang} />

      <div className={styles.details}>
        <section className={`panel ${styles.card}`} aria-labelledby="skills-title">
          <h2 id="skills-title" className={styles.cardTitle}>
            {t.skillsTitle}
          </h2>
          {t.skillGroups.map((group) => (
            <div key={group.name} className={styles.skillGroup}>
              <h3 className={styles.skillGroupName}>{group.name}</h3>
              <ul className={styles.skills}>
                {group.skills.map((skill) => (
                  <li key={skill} className={styles.skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <div className={styles.sideColumn}>
          <section className={`panel ${styles.card} ${styles.languages}`} aria-labelledby="languages-title">
            <h2 id="languages-title" className={styles.cardTitle}>
              {t.languagesTitle}
            </h2>
            <ul className={styles.plainList}>
              {t.languages.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </section>

          <section className={`panel ${styles.card} ${styles.education}`} aria-labelledby="education-title">
            <h2 id="education-title" className={styles.cardTitle}>
              {t.educationTitle}
            </h2>
            <p className={styles.bodyText}>
              {t.education.degree}
              <br />
              {t.education.detail}
            </p>
          </section>

          {CV_URL ? (
            <a href={CV_URL} className={`btn ${styles.cvButton}`} hrefLang="en" download>
              <span aria-hidden="true">⬇&nbsp;</span>
              {t.cvButton}
            </a>
          ) : (
            // Placeholder until the CV PDF exists: looks like the button, links nowhere.
            <span className={`btn ${styles.cvButton}`} aria-disabled="true" title={t.cvSoon}>
              <span aria-hidden="true">⬇&nbsp;</span>
              {t.cvButton}
            </span>
          )}
        </div>
      </div>
    </main>
  );
}
