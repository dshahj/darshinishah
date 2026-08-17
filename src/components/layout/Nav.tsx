"use client";

import { useState, useEffect, useCallback } from "react";
import { NAV_ITEMS } from "@/components/layout/navItems";
import { NavList } from "@/components/layout/NavList";

export function Nav() {
  const [active, setActive] = useState("intro");
  const [menuOpen, setMenuOpen] = useState(false);

  /* Same 160px "current section" line as CaseStudyNav and ArticleBar, so all
     three rails agree on what is current. This replaced an IntersectionObserver
     whose ratio threshold a full-height section can never meet: the ratio is
     measured against the section's own height, so anything taller than the
     observation band stays below the threshold and the rail never advances. */
  useEffect(() => {
    const onScroll = () => {
      const line = 160;
      let current: string = NAV_ITEMS[0].id;
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleLinkClick = useCallback((id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  return (
    <>
      {/* Desktop sidebar — fixed at top:220px left:40px, outside the section grid */}
      <nav className="hidden md:block fixed top-[220px] left-[40px] z-70">
        <NavList items={NAV_ITEMS} active={active} onSelect={handleLinkClick} />
      </nav>

      {/* Mobile hamburger button */}
      <button
        className="md:hidden fixed top-6 right-4 z-70 text-fg flex items-center justify-center"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          {menuOpen ? (
            <>
              <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <line x1="3" y1="6"  x2="17" y2="6"  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </>
          )}
        </svg>
      </button>

      {/* Mobile full-screen overlay */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-bg flex flex-col justify-start pt-[25vh] px-4">
          <NavList items={NAV_ITEMS} active={active} onSelect={handleLinkClick} size="lg" />
        </div>
      )}
    </>
  );
}
