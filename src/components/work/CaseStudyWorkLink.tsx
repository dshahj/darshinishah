"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* The "Work" back-link, pinned at the top (col 3). Hidden while the
   full-bleed hero fills the landing view; fades in once you scroll into
   the case study. */
export function CaseStudyWorkLink() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`hidden md:grid fixed top-6 left-0 right-0 z-70 px-[40px] grid-cols-12 gap-[20px] pointer-events-none transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <Link
        href="/#work"
        tabIndex={visible ? 0 : -1}
        className={`col-start-3 col-span-4 w-fit text-caption text-muted hover:text-fg transition-colors inline-flex items-center gap-1 ${
          visible ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path
            d="M7.5 2.5L4 6l3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Work
      </Link>
    </div>
  );
}
