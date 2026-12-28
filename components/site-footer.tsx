import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="gutter bg-deep pt-16 pb-28 text-white md:pb-12">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-x-16 gap-y-10">
        <p className="font-display text-title leading-none font-extrabold">{site.tagline}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="grid min-h-12 place-items-center font-semibold hover:underline hover:underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="w-full text-[0.9375rem] text-mist">
          Concept demo. The {site.name} name, logo and mascot belong to their owner. The people in the photos are AI-made examples, not real trainers or clients. Designed by{" "}
          <a href={site.agency.href} className="font-semibold underline underline-offset-4">
            {site.agency.name}
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
