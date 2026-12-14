import Link from "next/link";
import type { Project } from "@/content/projects";
import styles from "./projects.module.css";

/** A project card styled as a game cartridge. */
export default function Cartridge({ project }: { project: Project }) {
  const body = (
    <>
      <div className={styles.label} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className={styles.screen}>
        {project.screenshot ? (
          <img
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            width={project.screenshot.width}
            height={project.screenshot.height}
            style={project.screenshot.position ? { objectPosition: project.screenshot.position } : undefined}
            loading="lazy"
          />
        ) : (
          <span className={styles.unknown} aria-hidden="true">
            {project.screenshotLabel}
          </span>
        )}
      </div>
      <div className={styles.body}>
        <span className={project.status === "LIVE" ? styles.live : styles.loading}>
          {project.status}
        </span>
        <h2 className={styles.title}>{project.title}</h2>
        <p className={styles.blurb}>{project.blurb}</p>
        <ul className={styles.tags} aria-label="Tags">
          {project.tags.map((tag) => (
            <li key={tag} className="chip chip--small">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  if (!project.href) {
    return (
      <div className={`panel ${styles.cartridge}`} data-project={project.id}>
        {body}
      </div>
    );
  }
  return (
    <Link
      href={project.href}
      className={`panel card ${styles.cartridge}`}
      aria-label={project.linkLabel}
      data-project={project.id}
    >
      {body}
    </Link>
  );
}
