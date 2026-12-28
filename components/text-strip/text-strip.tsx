"use client";

import { useEffect, useRef } from "react";
import styles from "./text-strip.module.css";

const words = ["No traffic", "No waiting", "No excuses", "Kem cho", "Fitness comes home"];
const SPEED = 70; // pixels per second at rest
const COPIES = 4;

const Dumbbell = () => (
  <svg viewBox="0 0 64 32" className={styles.icon} aria-hidden>
    <path d="M18 16h28" stroke="currentColor" strokeWidth="6" />
    <rect x="8" y="3" width="11" height="26" rx="5" fill="currentColor" />
    <rect x="45" y="3" width="11" height="26" rx="5" fill="currentColor" />
    <rect x="1" y="9" width="6" height="14" rx="3" fill="currentColor" />
    <rect x="57" y="9" width="6" height="14" rx="3" fill="currentColor" />
  </svg>
);

/**
 * A band of text that speeds up, and changes direction, with the scroll.
 * Adapted from Scroll Based Velocity by Magic UI (MIT). See THIRD-PARTY-NOTICES.md.
 */
export function TextStrip() {
  const band = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bandEl = band.current;
    const rowEl = row.current;
    if (!bandEl || !rowEl || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = 0;
    let x = 0;
    let boost = 0;
    let direction = 1;
    let scroll = scrollY;
    let unit = 0;

    const size = new ResizeObserver(() => (unit = rowEl.scrollWidth / COPIES));
    size.observe(rowEl);

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      const delta = Math.min((time - last) / 1000, 0.05);
      last = time;
      if (!unit || !delta) return;
      const velocity = (scrollY - scroll) / delta;
      scroll = scrollY;
      if (Math.abs(velocity) > 60) direction = Math.sign(velocity);
      boost += (Math.min(5, Math.abs(velocity) / 260) - boost) * (1 - Math.exp(-delta * 7));
      x = (((x + direction * SPEED * (1 + boost) * delta) % unit) + unit) % unit;
      rowEl.style.transform = `translate3d(${-x}px, 0, 0)`;
    };

    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      scroll = scrollY;
      frame = requestAnimationFrame(tick);
    });
    watch.observe(bandEl);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      watch.disconnect();
    };
  }, []);

  return (
    <div className={styles.holder}>
      <p className="sr-only">{words.join(". ")}.</p>
      <div ref={band} className={styles.band} aria-hidden>
        <div ref={row} className={styles.row}>
          {Array.from({ length: COPIES }, (_, copy) => (
            <div key={copy} className={styles.unit}>
              {words.map((word) => (
                <span key={word} className={styles.word}>
                  {word}
                  <Dumbbell />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
