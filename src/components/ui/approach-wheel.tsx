"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type ApproachWheelProps = {
  locale: Locale;
  eyebrow: string;
  title: string;
  lead: string;
  areas: { heading: string; text: string }[];
  /** Optional link under the list */
  children?: ReactNode;
};

const CENTER = 200;
const OUTER = 188;
const INNER = 66;

const segments = [
  { from: 210, to: 330, fill: "#fbfaf7", ink: "#111827", tone: "var(--ink)" },
  { from: 90, to: 210, fill: "var(--amber)", ink: "#111827", tone: "var(--amber)" },
  { from: 330, to: 450, fill: "var(--green)", ink: "#ffffff", tone: "var(--green)" },
];

const labels: Record<Locale, { wheel: string; areas: [string, string][] }> = {
  es: {
    wheel:
      "Rueda con las tres ideas de Amawa: estrategia e innovación, aprendizaje y desarrollo, exploración y conexión",
    areas: [
      ["Estrategia", "e innovación"],
      ["Aprendizaje", "y desarrollo"],
      ["Exploración", "y conexión"],
    ],
  },
  en: {
    wheel:
      "Wheel with Amawa's three ideas: strategy and innovation, learning and development, exploration and connection",
    areas: [
      ["Strategy", "& innovation"],
      ["Learning", "& development"],
      ["Exploration", "& connection"],
    ],
  },
};

function point(angle: number, radius: number) {
  const radians = (angle * Math.PI) / 180;
  return [CENTER + radius * Math.cos(radians), CENTER + radius * Math.sin(radians)].map((value) =>
    Number(value.toFixed(2)),
  );
}

function segmentPath(from: number, to: number) {
  const start = point(from, OUTER).join(" ");
  const end = point(to, OUTER).join(" ");
  const innerEnd = point(to, INNER).join(" ");
  const innerStart = point(from, INNER).join(" ");
  return `M${start}A${OUTER} ${OUTER} 0 0 1 ${end}L${innerEnd}A${INNER} ${INNER} 0 0 0 ${innerStart}Z`;
}

export function ApproachWheel({
  locale,
  eyebrow,
  title,
  lead,
  areas,
  children,
}: ApproachWheelProps) {
  const wheel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [touched, setTouched] = useState(false);
  const reducedMotion = useReducedMotion();
  const id = useId();

  useEffect(() => {
    if (!wheel.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(wheel.current);
    return () => observer.disconnect();
  }, []);

  // The wheel turns on its own until the visitor chooses an area.
  useEffect(() => {
    if (!visible || touched || reducedMotion) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % 3), 5200);
    return () => window.clearInterval(timer);
  }, [visible, touched, reducedMotion]);

  const choose = (index: number) => {
    setTouched(true);
    setActive(index);
  };

  return (
    <div className="wrap wheel-grid">
      <div className={visible ? "wheel play" : "wheel"} data-on={active} ref={wheel}>
        <svg viewBox="0 0 400 400" role="img" aria-label={labels[locale].wheel}>
          {segments.map((segment, index) => {
            const [x, y] = point((segment.from + segment.to) / 2, (OUTER + INNER) / 2);
            const [first, second] = labels[locale].areas[index];
            return (
              <g
                key={segment.from}
                className={index === active ? "seg on" : "seg"}
                data-a={index}
                onMouseEnter={() => choose(index)}
                onClick={() => choose(index)}
              >
                <path
                  d={segmentPath(segment.from, segment.to)}
                  fill={segment.fill}
                  stroke="var(--paper)"
                  strokeWidth="3"
                />
                <text textAnchor="middle" fill={segment.ink}>
                  <tspan x={x} y={y - 3}>
                    {first}
                  </tspan>
                  <tspan x={x} y={y + 16}>
                    {second}
                  </tspan>
                </text>
              </g>
            );
          })}
          <g className="hub">
            <circle cx="200" cy="200" r="60" fill="var(--paper)" />
            <use href="#amawa-mark" x="166" y="184" width="68" height="33" fill="var(--ink)" />
          </g>
        </svg>
      </div>
      <div>
        <h2 data-eb={eyebrow}>{title}</h2>
        <p className="lede" style={{ marginTop: "16px" }}>
          {lead}
        </p>
        <div className="area-list js-acc">
          {areas.map((area, index) => (
            <button
              key={area.heading}
              type="button"
              className={index === active ? "on" : undefined}
              style={{ "--tone": segments[index].tone } as CSSProperties}
              aria-expanded={index === active}
              aria-controls={`${id}-${index}`}
              onClick={() => choose(index)}
              onMouseEnter={() => choose(index)}
              onFocus={() => choose(index)}
            >
              <h3>{area.heading}</h3>
              <p id={`${id}-${index}`}>{area.text}</p>
            </button>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}
