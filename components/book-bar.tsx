"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

/** On phones, keeps the booking button in reach once the visitor has seen the living room. */
export function BookBar() {
  const pathname = usePathname();
  const [seen, setSeen] = useState(false);
  const [atForm, setAtForm] = useState(false);
  const show = seen && !atForm;

  useEffect(() => {
    const start = document.querySelector("[data-book-bar-from]");
    if (!start) {
      setSeen(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), {
      // Counts everything above the screen as visible, so a fast scroll cannot jump past it.
      rootMargin: "100000px 0px -35% 0px",
    });
    observer.observe(start);
    // It steps aside once the form itself is on the screen.
    const form = document.querySelector("[data-book]");
    const formObserver = new IntersectionObserver(([entry]) => setAtForm(entry.isIntersecting), { rootMargin: "0px 0px -25% 0px" });
    if (form) formObserver.observe(form);
    return () => {
      observer.disconnect();
      formObserver.disconnect();
    };
  }, [pathname]);

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-transform duration-200 ease-swap md:hidden [@media(max-height:460px)]:hidden ${show ? "" : "translate-y-[130%]"}`}
    >
      <Link href="#book" className="push-button w-full">
        {site.cta.label}
      </Link>
    </div>
  );
}
