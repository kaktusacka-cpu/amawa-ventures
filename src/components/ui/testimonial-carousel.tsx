"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  link: string;
  href: string | null;
  photo: StaticImageData | null;
  initials: string;
};

const labels = {
  es: {
    group: "Testimonios",
    previous: "Anterior",
    next: "Siguiente",
    pause: "Pausar",
    resume: "Reanudar",
  },
  en: {
    group: "Testimonials",
    previous: "Previous",
    next: "Next",
    pause: "Pause",
    resume: "Resume",
  },
};

/** Distance between two cards, in pixels. */
function cardStep(track: HTMLElement) {
  const [first, second] = Array.from(track.children) as HTMLElement[];
  return second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
}

/** Two testimonials at a time (one on mobile). They move every 7 s, and with the arrows. */
export function TestimonialCarousel({ locale, items }: { locale: Locale; items: Testimonial[] }) {
  const t = labels[locale];
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [stops, setStops] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const stopped = paused || reducedMotion;

  const goTo = useCallback(
    (target: number) => {
      const node = track.current;
      if (!node) return;
      const next = (target + stops) % stops;
      setPosition(next);
      node.scrollTo({ left: next * cardStep(node), behavior: reducedMotion ? "auto" : "smooth" });
    },
    [stops, reducedMotion],
  );

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const measure = () => {
      const total = Math.round((node.scrollWidth - node.clientWidth) / cardStep(node)) + 1;
      setStops(Math.max(1, total));
      setPosition(Math.round(node.scrollLeft / cardStep(node)));
    };
    const resize = new ResizeObserver(measure);
    resize.observe(node);
    const inView = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.3,
    });
    inView.observe(node);
    return () => {
      resize.disconnect();
      inView.disconnect();
    };
  }, []);

  useEffect(() => {
    if (stopped || hovered || !visible || stops < 2) return;
    const timer = window.setTimeout(() => goTo(position + 1), 7000);
    return () => window.clearTimeout(timer);
  }, [stopped, hovered, visible, stops, position, goTo]);

  // Keeps the dots right when the visitor swipes.
  const onScrollEnd = () => {
    const node = track.current;
    if (node) setPosition(Math.round(node.scrollLeft / cardStep(node)));
  };

  return (
    <>
      <div
        className="tcards"
        role="group"
        aria-label={t.group}
        tabIndex={0}
        ref={track}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onScrollEnd={onScrollEnd}
      >
        {items.map((item) => (
          <figure className="tcard" key={item.name}>
            {item.photo ? (
              <div className="tfoto">
                <Image src={item.photo} alt="" sizes="132px" />
              </div>
            ) : (
              <div className="tfoto tini" aria-hidden="true">
                {item.initials}
              </div>
            )}
            <div>
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <b>{item.name}</b>
                <span>{item.role}</span>
                {item.href?.startsWith("/") ? (
                  <Link className="link" href={item.href}>
                    {item.link}
                  </Link>
                ) : item.href ? (
                  <a className="link" href={item.href} target="_blank" rel="noopener">
                    {item.link}
                  </a>
                ) : null}
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
      <div className="tnav">
        <button
          type="button"
          className={stopped ? "tpausa off" : "tpausa"}
          aria-label={stopped ? t.resume : t.pause}
          onClick={() => setPaused((value) => !value)}
        />
        <button type="button" aria-label={t.previous} onClick={() => goTo(position - 1)}>
          ‹
        </button>
        <div className="tdots" aria-hidden="true">
          {Array.from({ length: stops }, (_, index) => (
            <i key={index} className={index === position ? "on" : undefined} />
          ))}
        </div>
        <button type="button" aria-label={t.next} onClick={() => goTo(position + 1)}>
          ›
        </button>
      </div>
    </>
  );
}
