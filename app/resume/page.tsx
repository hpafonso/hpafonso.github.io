import type { Metadata } from "next";
import { pageMetadata } from "@/content/site";
import { CV_URL, EDUCATION, LANGUAGES, SKILL_GROUPS } from "@/content/resume";
import LevelSelect from "./LevelSelect";
import styles from "./resume.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description:
    "Rui Rodrigues' career as a level select: QA Analyst at QAValue, QA Consultant at Noesis, plus skills, languages, education and a downloadable CV.",
  path: "/resume/",
});

export default function ResumePage() {
  return (
    <main id="main" className={`page ${styles.resume}`}>
      <section className={styles.intro}>
        <div className={styles.introHeading}>
          <p className="kicker">WORLD MAP</p>
          <h1 className={styles.title}>Career · level select</h1>
        </div>
        <p className={styles.introText}>Click a level to see what happened there.</p>
      </section>

      <LevelSelect />

      <div className={styles.details}>
        <section className={`panel ${styles.card}`} aria-labelledby="skills-title">
          <h2 id="skills-title" className={styles.cardTitle}>
            INVENTORY · SKILLS
          </h2>
          {SKILL_GROUPS.map((group) => (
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
              LANGUAGES
            </h2>
            <ul className={styles.plainList}>
              {LANGUAGES.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </section>

          <section className={`panel ${styles.card} ${styles.education}`} aria-labelledby="education-title">
            <h2 id="education-title" className={styles.cardTitle}>
              EDUCATION
            </h2>
            <p className={styles.bodyText}>
              {EDUCATION.degree}
              <br />
              {EDUCATION.detail}
            </p>
          </section>

          {CV_URL ? (
            <a href={CV_URL} className={`btn ${styles.cvButton}`} download>
              <span aria-hidden="true">⬇&nbsp;</span>DOWNLOAD CV (PDF)
            </a>
          ) : (
            // Placeholder until the CV PDF exists: looks like the button, links nowhere.
            <span className={`btn ${styles.cvButton}`} aria-disabled="true" title="CV coming soon">
              <span aria-hidden="true">⬇&nbsp;</span>DOWNLOAD CV (PDF)
            </span>
          )}
        </div>
      </div>
    </main>
  );
}
