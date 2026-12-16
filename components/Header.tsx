"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONTACT_PHONE, CONTACT_PHONE_HREF, ENROLL_HREF, LOGIN_HREF, nav } from "../lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Esc closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Hide on scroll down, show on scroll up. Always visible near the top.
  useEffect(() => {
    const TOP_ZONE = 80;
    const THRESHOLD = 6;
    let lastY = window.scrollY;

    // Scroll events already fire at most once per frame, so no rAF is needed.
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0);
      const delta = y - lastY;

      if (y < TOP_ZONE) {
        setHidden(false);
        lastY = y;
        return;
      }
      if (Math.abs(delta) <= THRESHOLD) return;

      if (delta > 0) {
        // Keep the bar while a link or button inside it has keyboard focus.
        if (!headerRef.current?.contains(document.activeElement)) setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The brief asks for the primary CTA to switch on the course page.
  const onCourse = pathname.startsWith("/learn");
  const ctaLabel = onCourse ? "ENROLL NOW" : "EXPLORE THE EXPERIENCE";
  const ctaHref = onCourse ? ENROLL_HREF : "/#experience";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b border-white/10 bg-navy-950 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] motion-reduce:duration-0 ${
        hidden && !open
          ? "pointer-events-none opacity-0 [transform:translate3d(0,-100%,0)]"
          : "opacity-100 [transform:translate3d(0,0,0)]"
      }`}
    >
      <div className="nav-fade container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="YB University, home"
          onClick={() => setOpen(false)}
          className="flex min-h-11 shrink-0 items-center"
        >
          <Image
            src="/yb-university-logo-horizontal-white.png"
            alt="YB University"
            width={160}
            height={38}
            priority
            className="h-auto w-[8.5rem] sm:w-40"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 whitespace-nowrap xl:flex 2xl:gap-7">
          {nav.map((item) => {
            const active = item.href.startsWith("/#")
              ? false
              : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-white ${
                  active ? "text-white underline decoration-sand decoration-2 underline-offset-8" : "text-white/70"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5 xl:gap-2 2xl:gap-5">
          <Link
            href={ctaHref}
            className="hidden whitespace-nowrap bg-white px-4 py-3.5 text-[0.68rem] lg:py-3 font-semibold uppercase tracking-[0.16em] text-navy-900 transition-[color,background-color,transform] duration-300 hover:bg-ivory motion-safe:hover:-translate-y-0.5 min-[480px]:inline-block sm:px-6 xl:px-3 xl:text-[0.6rem] 2xl:px-6 2xl:text-[0.68rem]"
          >
            {ctaLabel}
          </Link>
          <Link
            href={LOGIN_HREF}
            className="hidden whitespace-nowrap bg-[#94b55b] px-4 py-3.5 text-[0.68rem] lg:py-3 font-semibold uppercase tracking-[0.16em] text-navy-900 transition-[filter,transform] duration-300 hover:brightness-110 motion-safe:hover:-translate-y-0.5 min-[480px]:inline-block sm:px-6 xl:px-3 xl:text-[0.6rem] 2xl:px-6 2xl:text-[0.68rem]"
          >
            STUDENT LOGIN
          </Link>
          {/* Hidden below xl, same as the main nav links: there is no room for a
              phone number next to the logo and buttons on mobile/tablet without
              overlapping something, so it only shows once the full nav does. The
              size steps down between xl and 2xl for the same reason as the CTA
              and Student Login buttons just above: xl is the tightest width this
              row has to fit in. */}
          <a
            href={`tel:${CONTACT_PHONE_HREF}`}
            className="hidden whitespace-nowrap text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-white xl:inline-block xl:text-[0.6rem] 2xl:text-[0.68rem]"
          >
            {CONTACT_PHONE}
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            ref={menuButtonRef}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center xl:hidden"
          >
            <span className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-px w-full bg-white transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-white transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[4.5rem] z-50 overflow-y-auto overscroll-contain border-t border-white/10 bg-navy-950 pb-[env(safe-area-inset-bottom)] text-white xl:hidden"
        >
          <nav aria-label="Mobile" className="container-x flex flex-col py-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between gap-4 border-b border-white/10 py-5"
              >
                <span className="h-display text-3xl">{item.label}</span>
                <span className="hidden text-right text-xs text-white/50 sm:block">{item.note}</span>
              </Link>
            ))}
            <Link
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-2 bg-white px-7 py-4 text-center text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-navy-900"
            >
              {ctaLabel}
            </Link>
            <a
              href={`tel:${CONTACT_PHONE_HREF}`}
              className="mt-6 text-center text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white/70"
            >
              {CONTACT_PHONE}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
