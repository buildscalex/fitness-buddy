import Link from "next/link";

/** Holds a page's place until its build step. */
export function PlaceholderPage({ title, text }: { title: string; text: string }) {
  return (
    <section className="gutter grid min-h-[72svh] content-center justify-items-start gap-6 bg-violet pt-28 pb-16 text-white">
      <h1 className="text-title leading-none">{title}</h1>
      <p className="max-w-[40ch] text-lead">{text}</p>
      <Link href="/" className="push-button">
        Back to the front door
      </Link>
    </section>
  );
}
