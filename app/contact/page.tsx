import type { Metadata } from "next";
import { pageMetadata } from "@/content/site";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import { CONTACT_LINKS } from "@/content/contact";
import ContactForm from "./ContactForm";
import Countdown from "./Countdown";
import styles from "./contact.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Rui Rodrigues, QA Analyst in Porto: send a message, or find him by email, LinkedIn or GitHub.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <main id="main" className={`page page--narrow ${styles.contact}`}>
      <section className={styles.intro}>
        <div className={styles.introHeading}>
          <p className="kicker">GAME OVER? NOT YET.</p>
          <h1 className="title">
            CONTINUE? <Countdown className={styles.countdown} />
          </h1>
        </div>
        <p className={styles.introText}>
          Looking for a QA Analyst who also understands how products get built? Let&apos;s talk.
        </p>
      </section>

      <div className={styles.columns}>
        <ContactForm />

        <aside className={styles.aside} aria-label="Other ways to reach me">
          <ul className={styles.links}>
            {CONTACT_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`panel card ${styles.linkRow}`}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(link.download ? { download: "" } : {})}
                >
                  <span className={styles.linkLabel}>{link.label}</span>{" "}
                  <span className={styles.linkValue}>
                    {link.value}
                    {link.download && <span aria-hidden="true"> ⬇</span>}
                  </span>
                  {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.mascot}>
            <PixelSprite pose="curious" alt="" bob />
            <SpeechBubble className={styles.bubble}>
              I&apos;ll float your message straight to Rui&apos;s inbox.
            </SpeechBubble>
          </div>
        </aside>
      </div>
    </main>
  );
}
