import type { Metadata } from "next";
import { pageMetadata } from "@/content/site";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import { CONTACT, contactLinks } from "@/content/contact";
import type { Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";
import ContactForm from "./ContactForm";
import Countdown from "./Countdown";
import styles from "./contact.module.css";

export const contactMetadata = (lang: Lang): Metadata =>
  pageMetadata({ lang, ...CONTACT[lang].meta, path: "/contact/" });

export default function ContactPage({ lang }: { lang: Lang }) {
  const t = CONTACT[lang];

  return (
    <main id="main" className={`page page--narrow ${styles.contact}`}>
      <section className={styles.intro}>
        <div className={styles.introHeading}>
          <p className="kicker">{t.kicker}</p>
          <h1 className="title">
            {t.title} <Countdown className={styles.countdown} />
          </h1>
        </div>
        <p className={styles.introText}>
          {t.intro}
        </p>
      </section>

      <div className={styles.columns}>
        <ContactForm lang={lang} />

        <aside className={styles.aside} aria-label={t.asideLabel}>
          <ul className={styles.links}>
            {contactLinks(lang).map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`panel card ${styles.linkRow}`}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(link.download ? { download: "", hrefLang: "en" } : {})}
                >
                  <span className={styles.linkLabel}>{link.label}</span>{" "}
                  <span className={styles.linkValue}>
                    {link.value}
                    {link.download && <span aria-hidden="true"> ⬇</span>}
                  </span>
                  {link.external && <span className="sr-only"> {LAYOUT[lang].newTab}</span>}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.mascot}>
            <PixelSprite pose="curious" alt="" bob />
            <SpeechBubble className={styles.bubble}>
              {t.bubble}
            </SpeechBubble>
          </div>
        </aside>
      </div>
    </main>
  );
}
