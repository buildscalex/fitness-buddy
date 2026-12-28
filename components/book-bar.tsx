"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

/** On phones, keeps the booking button in reach once the visitor has seen the living room. */
export function BookBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const start = document.querySelector("[data-book-bar-from]");
    if (!start) {
      setShow(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setShow(entry.isIntersecting), {
      // Counts everything above the screen as visible, so a fast scroll cannot jump past it.
      rootMargin: "100000px 0px -35% 0px",
    });
    observer.observe(start);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-transform duration-200 ease-swap md:hidden ${show ? "" : "translate-y-[130%]"}`}
    >
      <Link href={site.cta.href} className="push-button w-full">
        {site.cta.label}
      </Link>
    </div>
  );
}
