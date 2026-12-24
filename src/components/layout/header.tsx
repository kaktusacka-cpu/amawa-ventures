"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BrandLogo } from "@/components/ui/brand-marks";
import { siteCopy } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { routePath, type RouteName } from "@/lib/routes";
import { LanguageSwitch } from "./language-switch";

const services = [
  { route: "bridge", name: "Amawa Bridge", tone: "var(--sea)" },
  { route: "programs", name: "Amawa Programs", tone: "var(--sun)" },
  { route: "experiences", name: "Amawa Experiences", tone: "var(--clay)" },
] as const;

/** Pages without their own place in the menu, and the entry they light up. */
const parents: Partial<Record<RouteName, RouteName[]>> = {
  bridge: ["innovationSafaris"],
  experiences: ["nepal"],
};

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = siteCopy[locale].nav;
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropClosed, setDropClosed] = useState(false);
  const [withMouse, setWithMouse] = useState(false);
  const servicesButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = () => setWithMouse(false);
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, []);

  const isCurrent = (route: RouteName) => {
    const path = routePath(locale, route);
    if (route === "home") return pathname === path;
    const inside = pathname === path || pathname.startsWith(`${path}/`);
    return inside || (parents[route] ?? []).some((child) => pathname === routePath(locale, child));
  };

  const link = (route: RouteName, label: string, className?: string) => (
    <Link
      href={routePath(locale, route)}
      className={className}
      aria-current={isCurrent(route) ? "page" : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {label}
    </Link>
  );

  const dropClass = ["drop", dropClosed && "cerrado", withMouse && "raton"]
    .filter(Boolean)
    .join(" ");

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href={routePath(locale, "home")} aria-label={t.homeLabel}>
          <BrandLogo />
        </Link>
        <button
          type="button"
          className="burger"
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {t.menu}
        </button>
        <nav className={menuOpen ? "nav open" : "nav"} id="nav" aria-label={t.main}>
          {link("home", t.home)}
          <div
            className={dropClass}
            onPointerDown={() => setWithMouse(true)}
            onMouseLeave={() => setDropClosed(false)}
            onFocus={() => setDropClosed(false)}
            onKeyDown={(event) => {
              if (event.key !== "Escape") return;
              servicesButton.current?.focus();
              setDropClosed(true);
            }}
          >
            <button
              type="button"
              className="sub"
              aria-haspopup="true"
              ref={servicesButton}
              onClick={() => setDropClosed(false)}
            >
              {t.services}
            </button>
            <div className="drop-menu">
              {services.map(({ route, name, tone }) => (
                <Link
                  key={route}
                  href={routePath(locale, route)}
                  style={{ "--tone": tone } as CSSProperties}
                  aria-current={isCurrent(route) ? "page" : undefined}
                  onClick={(event) => {
                    event.currentTarget.blur();
                    setDropClosed(true);
                    setMenuOpen(false);
                  }}
                >
                  <span className="dot" />
                  <span>
                    {name}
                    <small>{t[route]}</small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          {link("cases", t.cases)}
          {link("about", t.about)}
          {link("lab", "Lab")}
          {link("contact", t.contact)}
          {link("immersion", "Immersion 2027", "nav-cta")}
          <LanguageSwitch locale={locale} label={t.language} />
        </nav>
      </div>
    </header>
  );
}
