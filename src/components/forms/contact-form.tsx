"use client";

import Link from "next/link";
import { useActionState } from "react";
import { formsCopy } from "@/content/forms";
import { contactCopy } from "@/content/pages/contact";
import type { Locale } from "@/lib/i18n";
import { routePath } from "@/lib/routes";
import { sendContact } from "./actions";
import { FormNote } from "./form-note";
import { Honeypot } from "./honeypot";

export function ContactForm({ locale }: { locale: Locale }) {
  const t = contactCopy[locale];
  const messages = formsCopy[locale];
  const [state, action, pending] = useActionState(sendContact, { status: "idle" });
  const values = state.values ?? {};
  const lines = [
    t.lineUnknown,
    "Valencia Startup Immersion 2027",
    "Amawa Bridge",
    "Amawa Programs",
    "Amawa Experiences",
  ];
  const fallbackBody = [values.message, "", values.name, values.organization, values.email]
    .filter((line) => line !== undefined)
    .join("\n");

  return (
    <form className="form" action={action} noValidate>
      <div className="field">
        <span id="reason-label" style={{ fontSize: ".9rem", fontWeight: 500 }}>
          {t.looking}
        </span>
        <div className="seg" role="radiogroup" aria-labelledby="reason-label">
          {[t.optionTalk, t.optionProject].map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="reason"
                value={option}
                defaultChecked={option === (values.reason || t.optionTalk)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="pair">
        <div className="field">
          <label htmlFor="f-name">{t.name}</label>
          <input
            id="f-name"
            name="name"
            autoComplete="name"
            maxLength={120}
            defaultValue={values.name}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="f-organization">{t.organization}</label>
          <input
            id="f-organization"
            name="organization"
            autoComplete="organization"
            maxLength={160}
            defaultValue={values.organization}
          />
        </div>
      </div>
      <div className="pair">
        <div className="field">
          <label htmlFor="f-email">{t.email}</label>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            defaultValue={values.email}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="f-line">{t.line}</label>
          <select key={values.line} id="f-line" name="line" defaultValue={values.line}>
            {lines.map((line) => (
              <option key={line}>{line}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-message">{t.message}</label>
        <textarea
          id="f-message"
          name="message"
          rows={5}
          maxLength={5000}
          placeholder={t.messagePlaceholder}
          defaultValue={values.message}
        />
      </div>
      <Honeypot />
      <p className="small legal-nota">
        {t.legal} <Link href={routePath(locale, "privacy")}>{t.privacy}</Link>
      </p>
      <div>
        <button className="btn btn-ink" type="submit" disabled={pending}>
          {pending ? messages.sending : t.send}
        </button>
      </div>
      <FormNote
        locale={locale}
        state={state}
        success={messages.sent}
        fallback={{ subject: "Amawa Ventures", body: fallbackBody }}
      />
    </form>
  );
}
