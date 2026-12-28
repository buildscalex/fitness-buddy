"use client";

import { useCallback, useRef } from "react";
import { useScrollProgress } from "@/lib/use-scroll-progress";
import styles from "./locks.module.css";

const locks = [
  { title: "Certified", text: "We look at the training certificate before a trainer joins." },
  { title: "ID-checked", text: "We check who they are, so you know who you're letting in." },
  { title: "Matched to you", text: "Your goal, your timing, and a female trainer if you ask for one." },
];

/** Three bolts that slide open as the visitor scrolls. */
export function Locks() {
  const door = useRef<HTMLDivElement>(null);

  const slide = useCallback((progress: number) => {
    door.current?.querySelectorAll<HTMLElement>("li").forEach((lock, i) => {
      lock.dataset.open = String(progress > (i + 0.7) / (locks.length + 0.4));
    });
  }, []);

  useScrollProgress(door, slide, 0.75, 0.75);

  return (
    <section className={`gutter ${styles.section}`} aria-labelledby="locks-title">
      <div className={styles.wrap}>
        <h2 id="locks-title" className={styles.title}>
          Three locks before anyone reaches yours.
        </h2>
        <div ref={door} className={styles.door}>
          <ol className={styles.list}>
            {locks.map(({ title, text }) => (
              <li key={title} className={styles.lock} data-open="false">
                <div>
                  <h3 className={styles.name}>{title}</h3>
                  <p>{text}</p>
                </div>
                <div className={styles.bolt} aria-hidden>
                  <i />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
