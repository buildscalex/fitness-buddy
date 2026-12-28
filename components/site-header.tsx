"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/logo.webp";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => menu.current?.close(), [pathname]);

  return (
    <>
      <p className="gutter bg-deep py-2 text-center text-sm font-medium text-white">
        Concept demo by {site.agency.name}, not the official site
      </p>
      <header className="sticky top-0 z-40 h-0">
        <div className="relative" style={{ viewTransitionName: "site-header" }}>
          <div
            aria-hidden
            className={`absolute inset-0 bg-violet shadow-[0_4px_0_var(--color-violet-edge)] transition-opacity duration-200 ${solid ? "opacity-100" : "opacity-0"}`}
          />
          <div className="gutter relative flex items-center gap-2 py-3 text-white lg:gap-3">
            <Link href="/" className="mr-auto rounded-full" aria-label={`${site.name}, home`}>
              <Image src={logo} alt="" sizes="60px" loading="eager" className="size-15" />
            </Link>
            <nav aria-label="Main" className="hidden md:block">
              <ul className="flex">
                {nav.slice(1).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="grid min-h-12 place-items-center rounded-input px-4 font-semibold decoration-lime decoration-3 underline-offset-8 hover:underline aria-[current=page]:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              className="grid min-h-12 cursor-pointer place-items-center rounded-input bg-white px-5 font-bold text-deep md:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-lime text-deep"
      >
        <div className="gutter flex h-full flex-col py-4">
          <button
            type="button"
            onClick={() => menu.current?.close()}
            className="ml-auto min-h-12 cursor-pointer rounded-input bg-deep px-5 font-bold text-white"
          >
            Close
          </button>
          <ul className="my-auto">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => menu.current?.close()}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="block py-2 font-display text-5xl leading-none font-extrabold aria-[current=page]:text-violet"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="font-semibold">{site.tagline}</p>
        </div>
      </dialog>
    </>
  );
}
