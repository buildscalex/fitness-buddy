"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { icons, photos } from "@/components/services/service-media";
import { serviceDetails } from "@/lib/service-details";
import { services } from "@/lib/services";
import styles from "./floors.module.css";

/** The six services as floors of a building, with a lift panel that follows along. */
export function Floors() {
  const floors = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const items = [...(floors.current?.children ?? [])];
    let frame = 0;
    const update = () => {
      frame = 0;
      const next = Math.max(0, items.findLastIndex((item) => item.getBoundingClientRect().top < innerHeight * 0.5));
      setCurrent(next);
      items[next]?.setAttribute("data-play", "");
    };
    const wake = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
    };
  }, []);

  function ride(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const floor = document.getElementById(id);
    if (!floor) return;
    event.preventDefault();
    history.replaceState(null, "", `#${id}`);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    floor.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  }

  // Carries the chosen service into the booking form further down.
  function choose(id: string) {
    const goal = document.querySelector<HTMLSelectElement>("#book-goal");
    if (goal) goal.value = id;
  }

  return (
    <section className={`gutter ${styles.section}`} aria-label="Our services">
      <div className={styles.wrap}>
        <nav className={styles.lift} aria-label="Services on this page">
          <p className={styles.display} aria-hidden>
            <span style={{ transform: `translateY(${(current * -100) / services.length}%)` }}>
              {services.map(({ id }, i) => (
                <b key={id}>{i + 1}</b>
              ))}
            </span>
          </p>
          <ol className={styles.buttons}>
            {services.map(({ id, title }, i) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(event) => ride(event, id)} aria-current={i === current ? "true" : undefined}>
                  <i>{i + 1}</i> <span>{title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div ref={floors} className={styles.floors}>
          {services.map(({ id, title, text }, i) => {
            const Icon = icons[id];
            const { suits, includes, care } = serviceDetails[id];
            return (
              <article key={id} id={id} className={styles.floor} data-look={id}>
                <div className={styles.photo}>
                  <Image src={photos[id]} alt="" fill placeholder="blur" sizes="(max-width: 760px) 94vw, 460px" preload={i === 0} />
                  <span className={styles.number} aria-hidden>
                    {i + 1}
                  </span>
                  <div className={styles.icon}>
                    <Icon />
                  </div>
                </div>
                <div className={styles.words}>
                  <h2 className={styles.name}>{title}</h2>
                  <p className={styles.text}>{text}</p>
                  <h3>Good for you if</h3>
                  <p>{suits}</p>
                  <h3>In a session</h3>
                  <ul className={styles.includes}>
                    {includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {care && <p className={styles.care}>{care}</p>}
                  <a href="#book" className={styles.pick} onClick={() => choose(id)}>
                    Book a free {title.toLowerCase()} session
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
