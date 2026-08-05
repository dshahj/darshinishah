"use client";

import { useState, useEffect, useCallback } from "react";
import { NAV_ITEMS } from "@/components/layout/navItems";
import { NavList } from "@/components/layout/NavList";

export function Nav() {
  const [active, setActive] = useState("intro");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const els = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { threshold: 0.2, rootMargin: "-10% 0px -60% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
