import type { ReactNode } from "react";

/** The violet top of the Services and About pages. */
export function PageIntro({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`gutter bg-violet pt-[clamp(112px,12vw,168px)] pb-[clamp(48px,6vw,88px)] text-white ${className}`}>
      <div className="mx-auto max-w-[1240px]">
        <h1 className="max-w-[14ch] text-[clamp(2.75rem,7.4vw,7rem)] leading-[0.88] tracking-[-0.025em]">{title}</h1>
        <p className="mt-6 max-w-[42ch] text-lead font-medium">{children}</p>
      </div>
      <div data-book-bar-from />
    </section>
  );
}
