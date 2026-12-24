import { CountUp } from "@/components/ui/count-up";
import { EcosystemMap } from "@/components/ui/ecosystem-map";
import Link from "next/link";
import { homeCopy } from "@/content/pages/home";
import { routePath, type RouteName } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";

export function EcosystemsSection({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const path = (route: RouteName) => routePath(locale, route);

  return (
    <section className="band tint bridge" id="puente">
      <div className="wrap">
        <h2 data-eb={t.ecosystems.eyebrow}>{t.ecosystems.title}</h2>
        <div className="stats">
          <div>
            <b>
              <CountUp value={1500} suffix="+" />
            </b>
            <span>{t.ecosystems.detail}</span>
          </div>
          <div>
            <b>
              <CountUp value={120} suffix="+" />
            </b>
            <span>{t.ecosystems.detail2}</span>
          </div>
          <div>
            <b>
              <CountUp value={18} />
            </b>
            <span>{t.ecosystems.detail3}</span>
          </div>
          <div>
            <b>
              <CountUp value={3} />
            </b>
            <span>{t.ecosystems.detail4}</span>
          </div>
        </div>
        <div className="bridge-grid ways">
          <EcosystemMap label={t.ecosystems.mapLabel} />
          <div className="way-list">
            <div className="way">
              <h3>
                <Link href={path("bridgeToSpain")}>{t.ecosystems.link}</Link>
              </h3>
              <ul>
                {t.ecosystems.items.map((item) => (
                  <li key={item.label}>
                    <b>{item.label}</b>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
              <span className="go">{t.ecosystems.link2}</span>
            </div>
            <div className="way">
              <h3>
                <Link href={path("bridgeToEurope")}>{t.ecosystems.link3}</Link>
              </h3>
              <ul>
                {t.ecosystems.items2.map((item) => (
                  <li key={item.label}>
                    <b>{item.label}</b>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
              <span className="go">{t.ecosystems.link4}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
