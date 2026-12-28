"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import face from "@/assets/buddy-face.webp";
import { useScrollProgress } from "@/lib/use-scroll-progress";
import styles from "./how-it-works.module.css";
import { BookArt, ChatArt, DoorArt } from "./step-art";

const steps = [
  { title: "Book in a minute", text: "Tell us your area, your goal and a time that suits you.", Art: BookArt },
  { title: "Quick check on WhatsApp", text: "We message you to confirm the time and answer your questions.", Art: ChatArt },
  { title: "Your buddy arrives", text: "The bell rings, and your free first session starts at home.", Art: DoorArt },
];

/** The buddy travels along a route from step to step, right up to the door. */
export function HowItWorks() {
  const route = useRef<HTMLDivElement>(null);
  const track = useRef<SVGPathElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const buddy = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const stops = useRef<number[]>([]);

  const paint = useCallback((p: number) => {
    progress.current = p;
    const path = trail.current;
    if (!path || !buddy.current || !path.getAttribute("d")) return;
    const length = path.getTotalLength();
    const at = path.getPointAtLength(length * p);
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length * (1 - p)}`;
    buddy.current.style.transform = `translate(${at.x}px, ${at.y}px)`;
    route.current?.querySelectorAll("li").forEach((li, i) => {
      li.dataset.reached = String(length * p >= (stops.current[i] ?? 0) - 1);
    });
  }, []);

  // The route is drawn through the real positions of the three pictures, so it fits every screen.
  useEffect(() => {
    const list = route.current;
    if (!list) return;
    const draw = () => {
      const box = list.getBoundingClientRect();
      const points = [...list.querySelectorAll<HTMLElement>("[data-stop]")].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      const across = points[2].x - points[0].x > points[2].y - points[0].y;
      const first = across ? { x: -box.left - 60, y: points[0].y + 90 } : { x: points[0].x, y: points[0].y - 84 };
      let d = `M${first.x} ${first.y}`;
      const lengths: number[] = [];
      let from = first;
      for (const to of points) {
        const mid = across ? (to.x - from.x) / 2 : (to.y - from.y) / 2;
        d += across
          ? `C${from.x + mid} ${from.y} ${to.x - mid} ${to.y} ${to.x} ${to.y}`
          : `C${from.x + 46} ${from.y + mid} ${to.x + 46} ${to.y - mid} ${to.x} ${to.y}`;
        trail.current?.setAttribute("d", d);
        lengths.push(trail.current?.getTotalLength() ?? 0);
        from = to;
      }
      stops.current = lengths;
      track.current?.setAttribute("d", d);
      paint(progress.current);
    };
    const observer = new ResizeObserver(draw);
    observer.observe(list);
    return () => observer.disconnect();
  }, [paint]);

  useScrollProgress(route, paint, 0.78, 0.72);

  return (
    <section className={`gutter ${styles.section}`} aria-labelledby="how-title">
      <div className={styles.wrap}>
        <h2 id="how-title" className={styles.title}>
          From hello to your first squat in three steps.
        </h2>
        <div ref={route} className={styles.route}>
          <svg className={styles.map} aria-hidden>
            <path ref={track} className={styles.track} />
            <path ref={trail} className={styles.trail} />
          </svg>
          <ol className={styles.steps}>
          {steps.map(({ title, text, Art }) => (
            <li key={title} className={styles.step} data-reached="false">
              <div className={styles.tile} data-stop>
                <Art />
              </div>
              <div>
                <h3 className={styles.name}>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
          </ol>
          <div ref={buddy} className={styles.buddy} aria-hidden>
            <Image src={face} alt="" sizes="60px" />
          </div>
        </div>
      </div>
    </section>
  );
}
