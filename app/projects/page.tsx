import type { Metadata } from "next";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import { PROJECTS } from "@/content/projects";
import Cartridge from "./Cartridge";
import styles from "./projects.module.css";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main id="main" className="page">
      <section className={styles.intro}>
        <div className={styles.introHeading}>
          <p className="kicker">SELECT A CARTRIDGE</p>
          <h1 className={styles.heading}>Projects</h1>
        </div>
        <p className={styles.introText}>
          Products I built with Claude Code. I own the product decisions, the QA and the test
          strategy for each one.
        </p>
      </section>

      <ul className={styles.grid} aria-label="Projects">
        {PROJECTS.map((project) => (
          <li key={project.id}>
            <Cartridge project={project} />
          </li>
        ))}
      </ul>

      <section className="mascot-row" aria-label="Tip">
        <PixelSprite pose="curious" alt="" bob />
        <SpeechBubble className={styles.bubble}>Pick a cartridge to open its case study.</SpeechBubble>
      </section>
    </main>
  );
}
