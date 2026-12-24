"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type RotatingPhotosProps = {
  images: StaticImageData[];
  alts?: string[];
  className?: string;
  style?: CSSProperties;
  /** Position on the page, so that several blocks do not change at the same moment */
  offset?: number;
};

export function RotatingPhotos({
  images,
  alts = [],
  className = "",
  style,
  offset = 0,
}: RotatingPhotosProps) {
  const [current, setCurrent] = useState(0);
  const reducedMotion = useReducedMotion();
  const total = images.length;

  useEffect(() => {
    if (reducedMotion || total < 2) return;
    const next = () => setCurrent((index) => (index + 1) % total);
    let interval = 0;
    const start = window.setTimeout(
      () => {
        next();
        interval = window.setInterval(next, 4600);
      },
      2400 + (offset % 5) * 850,
    );
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [reducedMotion, total, offset]);

  return (
    <div className={`rot ${className}`.trim()} style={style}>
      {images.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt={alts[index] ?? ""}
          className={index === current ? "on" : undefined}
          aria-hidden={index !== current}
          sizes="(max-width: 860px) 100vw, 600px"
        />
      ))}
    </div>
  );
}
