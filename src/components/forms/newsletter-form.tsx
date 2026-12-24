"use client";

import Link from "next/link";
import { useActionState } from "react";
import { formsCopy } from "@/content/forms";
import { siteCopy } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { routePath } from "@/lib/routes";
import { subscribe } from "./actions";
import { FormNote } from "./form-note";
import { Honeypot } from "./honeypot";

export function NewsletterForm({ locale }: { locale: Locale }) {
  const t = siteCopy[locale].closing;
  const messages = formsCopy[locale];
  const [state, action, pending] = useActionState(subscribe, { status: "idle" });
  const email = state.values?.email ?? "";

  return (
    <form className="path" action={action} noValidate>
      <h3>{t.newsTitle}</h3>
      <p>{t.newsText}</p>
      <div className="news">
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder={t.email}
          aria-label={t.email}
          defaultValue={email}
          required
        />
        <button className="btn btn-solid" type="submit" disabled={pending}>
          {pending ? messages.sending : t.subscribe}
        </button>
      </div>
      <p className="small legal-nota">
        {t.newsLegal} <Link href={routePath(locale, "privacy")}>{t.privacy}</Link>
      </p>
      <Honeypot />
      <FormNote
        locale={locale}
        state={state}
        success={messages.subscribed}
        fallback={{ subject: `Newsletter: ${t.subscribe}`, body: email }}
      />
    </form>
  );
}
