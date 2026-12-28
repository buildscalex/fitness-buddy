import { type RefObject, useEffect } from "react";

/**
 * Calls `onChange` with 0 to 1 while an element travels up the screen.
 * 0: its top reaches `from` (a share of the screen height). 1: its bottom reaches `to`.
 * People who prefer less motion get 1 straight away.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onChange: (progress: number) => void, from = 0.8, to = 0.6) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onChange(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const start = innerHeight * from;
      const distance = box.height + start - innerHeight * to;
      onChange(Math.min(1, Math.max(0, (start - box.top) / distance)));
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
    // The caller passes a stable function.
  }, [ref, onChange, from, to]);
}
