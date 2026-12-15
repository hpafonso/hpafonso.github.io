"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Lang } from "@/content/i18n";
import { CONTACT, EMAIL, FORMSPREE_ENDPOINT, MESSAGE_MAX, MESSAGE_MIN, NAME_MAX } from "@/content/contact";
import styles from "./contact.module.css";

type Field = "name" | "email" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const FIELDS: Field[] = ["name", "email", "message"];
const EMPTY: Values = { name: "", email: "", message: "" };
// Pragmatic check: something@something.tld, no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validate(values: Values, lang: Lang): Errors {
  const t = CONTACT[lang].errors;
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = t.nameMissing;
  else if (name.length > NAME_MAX) errors.name = t.nameLong;

  if (!email) errors.email = t.emailMissing;
  else if (!EMAIL_PATTERN.test(email)) errors.email = t.emailInvalid;

  if (!message) errors.message = t.messageMissing;
  else if (message.length < MESSAGE_MIN)
    errors.message = t.messageShort;
  else if (message.length > MESSAGE_MAX)
    errors.message = t.messageLong;

  return errors;
}

/** "SEND A MESSAGE" card: validates in the browser, then posts to Formspree. */
export default function ContactForm({ lang }: { lang: Lang }) {
  const t = CONTACT[lang].form;
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  };

  function update(field: Field, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    // After the first submit attempt, errors clear as soon as a field is fixed.
    if (submitted) setErrors(validate(next, lang));
    if (status === "sent" || status === "failed") setStatus("idle");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setSubmitted(true);
    const found = validate(values, lang);
    setErrors(found);
    const firstInvalid = FIELDS.find((field) => found[field]);
    if (firstInvalid) {
      refs[firstInvalid].current?.focus();
      return;
    }
    if (!FORMSPREE_ENDPOINT) {
      setStatus("failed");
      return;
    }

    setStatus("sending");
    const data = new FormData(event.currentTarget);
    data.set("name", values.name.trim());
    data.set("email", values.email.trim());
    data.set("message", values.message.trim());
    data.set("_subject", `Portfolio message from ${values.name.trim()}`);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Formspree answered ${response.status}`);
      setStatus("sent");
      setValues(EMPTY);
      setSubmitted(false);
      setErrors({});
    } catch {
      setStatus("failed");
    }
  }

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    className: styles.input,
  });

  const error = (field: Field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className={styles.error}>
        <span aria-hidden="true">✖ </span>
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      className={`panel ${styles.form}`}
      aria-labelledby="contact-form-title"
      noValidate
      onSubmit={onSubmit}
    >
      <h2 id="contact-form-title" className={styles.formTitle}>
        {t.title}
      </h2>

      <div className={styles.field}>
        <label htmlFor="contact-name" className={styles.label}>
          {t.name}
        </label>
        <input
          {...fieldProps("name")}
          ref={refs.name}
          type="text"
          autoComplete="name"
          placeholder={t.namePlaceholder}
          required
          maxLength={NAME_MAX}
          onChange={(e) => update("name", e.target.value)}
        />
        {error("name")}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email" className={styles.label}>
          {t.email}
        </label>
        <input
          {...fieldProps("email")}
          ref={refs.email}
          type="email"
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          required
          onChange={(e) => update("email", e.target.value)}
        />
        {error("email")}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message" className={styles.label}>
          {t.message}
        </label>
        <textarea
          {...fieldProps("message")}
          ref={refs.message}
          className={`${styles.input} ${styles.textarea}`}
          placeholder={t.messagePlaceholder}
          rows={5}
          required
          minLength={MESSAGE_MIN}
          maxLength={MESSAGE_MAX}
          onChange={(e) => update("message", e.target.value)}
        />
        {error("message")}
      </div>

      {/* Spam trap: people never see or fill it, bots do. Formspree drops those submissions. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className={styles.trap} aria-hidden="true" />

      <button type="submit" className={`btn ${styles.submit}`} disabled={status === "sending"}>
        {status === "sending" ? (
          t.sending
        ) : (
          <>
            {t.send}<span aria-hidden="true">&nbsp;▶</span>
          </>
        )}
      </button>

      <div role="status" className={styles.statusSlot}>
        {status === "sent" && (
          <p className={`${styles.status} ${styles.sent}`}>
            <strong>{t.sentTitle}</strong> {t.sentText}
          </p>
        )}
      </div>
      <div role="alert" className={styles.statusSlot}>
        {status === "failed" && (
          <p className={`${styles.status} ${styles.failed}`}>
            <strong>{t.failedTitle}</strong> {t.failedText[0]}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            {t.failedText[1]}
          </p>
        )}
      </div>
    </form>
  );
}
