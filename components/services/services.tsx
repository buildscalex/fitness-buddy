"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import { icons, photos } from "./service-media";
import styles from "./services.module.css";

function play(card: Element) {
  card.removeAttribute("data-play");
  void (card as HTMLElement).offsetWidth; // restarts the CSS animation
  card.setAttribute("data-play", "");
}

/**
 * Bento grid. The light on the card edges follows the mouse across neighbouring cards.
 * Adapted from MagicBento by React Bits (MIT + Commons Clause). See THIRD-PARTY-NOTICES.md.
 */
export function Services() {
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const gridEl = grid.current;
    if (!gridEl) return;
    const cards = [...gridEl.querySelectorAll<HTMLElement>("[data-card]")];
    let frame = 0;
    let mouse = { x: 0, y: 0 };

    const light = () => {
      frame = 0;
      for (const card of cards) {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--x", `${mouse.x - box.left}px`);
        card.style.setProperty("--y", `${mouse.y - box.top}px`);
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouse = { x: event.clientX, y: event.clientY };
      gridEl.dataset.lit = "true";
      frame ||= requestAnimationFrame(light);
    };
    const leave = () => delete gridEl.dataset.lit;

    // Each icon plays once when its card arrives.
    const arrive = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          arrive.unobserve(entry.target);
          play(entry.target);
        }
      },
      { threshold: 0.6 },
    );
    cards.forEach((card) => arrive.observe(card));

    gridEl.addEventListener("pointermove", move);
    gridEl.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      arrive.disconnect();
      gridEl.removeEventListener("pointermove", move);
      gridEl.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section className={`gutter ${styles.section}`} aria-labelledby="services-title">
      <div className={styles.wrap}>
        <h2 id="services-title" className={styles.title}>
          Six ways to move. All at your place.
        </h2>
        <ul ref={grid} className={styles.grid}>
          {services.map(({ id, title, text }) => {
            const Icon = icons[id];
            return (
              <li key={id} className={styles.cell} data-id={id}>
                <Link href={`/services#${id}`} className={styles.card} data-card onPointerEnter={(e) => e.pointerType === "mouse" && play(e.currentTarget)}>
                  <div className={styles.photo}>
                    <Image
                      src={photos[id]}
                      alt=""
                      fill
                      placeholder="blur"
                      sizes={id === "weight-loss" || id === "couple-family" ? "(max-width: 1000px) 100vw, 620px" : "(max-width: 620px) 45vw, (max-width: 1000px) 50vw, 380px"}
                    />
                  </div>
                  <div className={styles.words}>
                    <div className={styles.badge}>
                      <Icon />
                    </div>
                    <h3 className={styles.name}>{title}</h3>
                    <p className={styles.text}>{text}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
