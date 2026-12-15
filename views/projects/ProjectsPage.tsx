import type { Metadata } from "next";
import { pageMetadata } from "@/content/site";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import type { Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";
import { PROJECTS_PAGE, projects } from "@/content/projects";
import Cartridge from "./Cartridge";
import styles from "./projects.module.css";

export const projectsMetadata = (lang: Lang): Metadata =>
  pageMetadata({ lang, ...PROJECTS_PAGE[lang].meta, path: "/projects/" });

export default function ProjectsPage({ lang }: { lang: Lang }) {
  const t = PROJECTS_PAGE[lang];

  return (
    <main id="main" className="page">
      <section className={styles.intro}>
        <div className={styles.introHeading}>
          <p className="kicker">{t.kicker}</p>
          <h1 className={styles.heading}>{t.title}</h1>
        </div>
        <p className={styles.introText}>
          {t.intro}
        </p>
      </section>

      <ul className={styles.grid} aria-label={t.title}>
        {projects(lang).map((project) => (
          <li key={project.id}>
            <Cartridge lang={lang} project={project} />
          </li>
        ))}
      </ul>

      <section className="mascot-row" aria-label={LAYOUT[lang].tipLabel}>
        <PixelSprite pose="curious" alt="" bob />
        <SpeechBubble className={styles.bubble}>{t.bubble}</SpeechBubble>
      </section>
    </main>
  );
}
