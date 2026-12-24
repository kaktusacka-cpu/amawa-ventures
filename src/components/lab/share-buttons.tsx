"use client";

import { useState } from "react";
import { labCopy } from "@/content/lab/copy";
import type { Locale } from "@/lib/i18n";

export function ShareButtons({ locale, url }: { locale: Locale; url: string }) {
  const t = labCopy[locale];
  const [message, setMessage] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setMessage(t.copied);
    } catch {
      setMessage(t.copyFailed);
    }
    window.setTimeout(() => setMessage(""), 2600);
  };

  return (
    <div className="lab-share">
      <a
        className="btn btn-ghost"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener"
      >
        {t.linkedin}
      </a>
      <button type="button" className="btn btn-ghost" onClick={copy}>
        {t.copy}
      </button>
      <span className="small" role="status">
        {message}
      </span>
    </div>
  );
}
