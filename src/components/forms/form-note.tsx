import { siteConfig } from "@/config/site";
import { formsCopy } from "@/content/forms";
import type { Locale } from "@/lib/i18n";
import type { FormState } from "./actions";

type FormNoteProps = {
  locale: Locale;
  state: FormState;
  success: string;
  /** Used when the site cannot send emails yet */
  fallback: { subject: string; body: string };
};

export function FormNote({ locale, state, success, fallback }: FormNoteProps) {
  const t = formsCopy[locale];
  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(fallback.subject)}&body=${encodeURIComponent(fallback.body)}`;

  return (
    <div role="status">
      {state.status === "idle" ? null : (
        <p className="note">
          {state.status === "sent" ? success : null}
          {state.status === "invalid-email" ? t.invalidEmail : null}
          {state.status === "missing" ? t.missing : null}
          {state.status === "failed" ? (
            <>
              {t.failed} <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </>
          ) : null}
          {state.status === "not-configured" ? (
            <>
              {t.openEmail} <a href={mailto}>{t.openEmailLink}</a>.
            </>
          ) : null}
        </p>
      )}
    </div>
  );
}
