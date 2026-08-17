"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import type { Section } from "@/lib/work";
import { NAV_ITEMS } from "@/components/layout/navItems";
import { NavList } from "@/components/layout/NavList";

/* Mobile-only top bar for case study and writing pages.

   On desktop the back-link and the section rail live in the page margins.
   A phone has no margins, so both were hidden and those pages ended up with
   no navigation at all. This puts them back: the back-link stays pinned on
   the left, and the page's own sections sit behind the hamburger on the
   right, rather than inventing a second nav pattern for small screens. */
export function ArticleBar({
  backHref,
  backLabel,
  sections,
}: {
  backHref: string;
  backLabel: string;
  sections: Section[];
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(sections[0]?.id ?? "");

  // Same 160px "current section" line as CaseStudyNav, so the sheet and the
  // desktop rail never disagree about where you are.
  useEffect(() => {
    const onScroll = () => {
      let current = sections[0]?.id ?? "";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 160) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  // Stop the page scrolling behind the open sheet.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const select = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="md:hidden">
      {/* Opaque band behind the controls, fading out below them, so content
          dissolves underneath the way the desktop scrim does instead of
          showing through. Sits above the page's TopScrim, below the
          controls. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-60 h-36"
        style={{
          background:
            "linear-gradient(to bottom, rgb(var(--_bg)) 0%, rgb(var(--_bg)) 55%, rgb(var(--_bg) / 0) 100%)",
        }}
      />

      {/* Back-link sits on the brand name's line, just after it. BrandName is
          fixed at top-6 left-4 and renders "Darshini Shah" at 16px/500, so it
          ends around 124px; the offset below clears it with a gap. */}
      {/* BrandName lays its characters out as baseline-aligned inline-blocks on
          a normal line box. So this link stays plain inline and lets its text
          drive the baseline too. An inline-flex takes its baseline from its
          first item, which here is the arrow, and that is what was landing the
          label a couple of pixels low. */}
      <div className="fixed top-6 left-0 right-0 z-70 px-4">
        <Link
          href={backHref}
          className="ml-[124px] text-caption text-muted hover:text-fg transition-colors"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
            className="inline-block align-middle mr-1"
          >
            <path
              d="M7.5 2.5L4 6l3.5 3.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {backLabel}
        </Link>
      </div>

      {/* Hamburger keeps the home page's exact slot: top-6 right-4. */}
      {sections.length > 0 && (
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close sections" : "Open sections"}
          aria-expanded={open}
          className="fixed top-6 right-4 z-70 text-fg flex items-center justify-center"
        >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {open ? (
                <>
                  <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              )}
          </svg>
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-60 bg-bg overflow-y-auto flex">
          {/* m-auto, not justify-center: when the list is taller than the
              viewport, justify-center pushes the top of the content above
              the scroll origin where it can't be reached. m-auto centres
              when there is room and falls back to top-aligned scrolling
              when there isn't. py-24 keeps it clear of the fixed brand
              name and back-link. */}
          <div className="m-auto w-full px-4 py-24">
            {/* Site nav first: from an article there is otherwise no way to
                reach the rest of the site on a phone. These leave the page,
                so they render as real links. */}
            <NavList
              items={NAV_ITEMS}
              active=""
              onSelect={() => setOpen(false)}
              hrefFor={(id) => `/#${id}`}
              size="lg"
            />
            {sections.length > 0 && (
              <>
                <div className="border-t border-border mt-8 mb-6" />
                <p className="text-caption capitalize text-subtle mb-3">
                  On this page
                </p>
                <NavList items={sections} active={active} onSelect={select} size="lg" />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
