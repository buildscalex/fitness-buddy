"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import hello from "@/assets/story/1-hello.webp";
import warmUp from "@/assets/story/2-warm-up.webp";
import work from "@/assets/story/3-work.webp";
import stretch from "@/assets/story/4-stretch.webp";
import plan from "@/assets/story/5-plan.webp";
import styles from "./session.module.css";

/** AI-made example pictures. They do not show real trainers or clients. */
const steps = [
  { from: 0, to: 5, title: "Hello", text: "Mat down, water ready. Your buddy asks how you slept and what feels stiff today.", photo: hello },
  { from: 5, to: 15, title: "Warm up", text: "Easy moves to wake up your joints. No jumping straight into the hard part.", photo: warmUp },
  { from: 15, to: 45, title: "Work", text: "The main workout, matched to your goal. Your buddy counts, corrects and cheers.", photo: work },
  { from: 45, to: 55, title: "Stretch", text: "Slow down and breathe, so tomorrow's stairs feel kinder.", photo: stretch },
  { from: 55, to: 60, title: "Plan next time", text: "Two minutes on what went well, then pick your next slot. Aavjo!", photo: plan },
];

/** A rounded frame that starts at 12 o'clock. pathLength 60 makes one unit one minute. */
const FRAME = "M150 6H252a42 42 0 0 1 42 42V346a42 42 0 0 1-42 42H48a42 42 0 0 1-42-42V48A42 42 0 0 1 48 6Z";

/**
 * The picture stays while the text scrolls, inside a clock that ticks through the hour.
 * The idea is adapted from Sticky Scroll Reveal by Aceternity UI. See THIRD-PARTY-NOTICES.md.
 */
export function Session() {
  const list = useRef<HTMLOListElement>(null);
  const clock = useRef<HTMLDivElement>(null);
  const [minute, setMinute] = useState(0);
  const [near, setNear] = useState(false);
  const active = Math.max(0, steps.findLastIndex((step) => minute >= step.from));

  // Fetch all five pictures shortly before the section arrives, so none appears blurred.
  useEffect(() => {
    if (!clock.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "1200px 0px" });
    observer.observe(clock.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    let frame = 0;
    const update = () => {
      frame = 0;
      const stacked = matchMedia("(max-width: 699px) and (orientation: portrait)").matches;
      // The line on the screen that counts as "now".
      const now = stacked ? (clock.current?.getBoundingClientRect().bottom ?? 0) + 140 : innerHeight * 0.56;
      let next = 0;
      items.forEach((item, i) => {
        const box = item.getBoundingClientRect();
        if (box.top > now) return;
        const { from, to } = steps[i];
        next = from + (to - from) * Math.min(1, (now - box.top) / box.height);
      });
      setMinute(Math.floor(next + 0.001));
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

  return (
    <section className={`gutter ${styles.section}`} data-night={active >= 2} aria-labelledby="session-title">
      <div className={styles.wrap}>
        <h2 id="session-title" className={styles.title}>
          Sixty minutes, start to finish.
        </h2>
        <div className={styles.columns}>
          <div className={styles.side} aria-hidden>
            <div ref={clock} className={styles.clock}>
              <svg viewBox="0 0 300 394" className={styles.ticks}>
                <path d={FRAME} pathLength={60} strokeDasharray="0.42 0.58" className={styles.tick} />
                {minute > 0 && <path d={FRAME} pathLength={60} strokeDasharray={`${"0.42 0.58 ".repeat(minute)}0 60`} className={styles.lit} />}
              </svg>
              <div className={styles.photos}>
                {steps.map(({ title, photo }, i) => (
                  <Image key={title} src={photo} alt="" fill loading={near ? "eager" : "lazy"} placeholder="blur" sizes="(max-width: 699px) 60vw, 460px" data-shown={i <= active} />
                ))}
              </div>
              <p className={styles.time}>
                <span>{minute}</span> min
              </p>
            </div>
          </div>
          <ol ref={list} className={styles.steps}>
            {steps.map(({ from, to, title, text }, i) => (
              <li key={title} className={styles.step} data-active={i === active}>
                <p className={styles.range}>
                  {from} to {to} min
                </p>
                <h3 className={styles.name}>{title}</h3>
                <p className={styles.text}>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
