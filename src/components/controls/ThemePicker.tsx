"use client";

import { useSyncExternalStore, useEffect, useMemo, useCallback } from "react";
import { usePathname } from "next/navigation";

const THEMES = [
  { id: "theme--16", bg: "rgb(255 255 255)", label: "White"      },
  { id: "theme--02", bg: "rgb(24 41 56)",    label: "Blue"       },
  { id: "theme--03", bg: "rgb(46 50 72)",    label: "Purple"     },
  { id: "theme--00", bg: "rgb(0 0 0)",       label: "Black"      },
];

// Only these two are offered off the home page.
const NEUTRAL_IDS = new Set(["theme--16", "theme--00"]);

// Routes locked to the white theme. The Workday study's figures are all
// light-mode product screenshots with no dark variants, so the dark themes
// would put white rectangles on a black page.
const LIGHT_ONLY_PATHS = new Set(["/work/adaptive-insights"]);

const THEME_KEY = "theme";
const THEME_EVENT = "theme-change";
// Default is dark: Black is what renders until a stored preference loads.
const DEFAULT_ID = "theme--00";

/* localStorage is an external store — absent during SSR and writable from
   outside React. Reading it through useSyncExternalStore with a server
   snapshot lets the active theme be derived rather than mirrored into state
   from inside an effect. */
function subscribeTheme(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function applyTheme(id: string) {
  THEMES.forEach((t) => document.body.classList.remove(t.id));
  document.body.classList.add(id);
}

export function ThemePicker() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isLightOnly = LIGHT_ONLY_PATHS.has(pathname);

  const stored = useSyncExternalStore(
    subscribeTheme,
    () => localStorage.getItem(THEME_KEY) ?? DEFAULT_ID,
    () => DEFAULT_ID
  );

  // The full palette lives on the home page; every other page is limited
  // to white and black. A light-only route offers just white.
  const themes = useMemo(() => {
    if (isLightOnly) return THEMES.filter((t) => t.id === "theme--16");
    return isHome ? THEMES : THEMES.filter((t) => NEUTRAL_IDS.has(t.id));
  }, [isHome, isLightOnly]);

  // Derived, not stored. When the preference isn't offered here (a color
  // picked on home, now on a case study) it falls back to the neutral — every
  // colored theme is dark, so Black — without touching what's persisted, so
  // the home preference survives the trip.
  const activeIndex = useMemo(() => {
    const i = themes.findIndex((t) => t.id === stored);
    if (i !== -1) return i;
    return Math.max(0, themes.findIndex((t) => t.id === DEFAULT_ID));
  }, [themes, stored]);

  // Pure DOM synchronisation: no state is set here, so the resolved theme is
  // whatever the store and the route agree on.
  useEffect(() => {
    applyTheme(themes[activeIndex].id);
  }, [themes, activeIndex]);

  /* Write, then announce — the event pulls the new value back through the
     store, which re-derives activeIndex and repaints the body. */
  const handleClick = useCallback(() => {
    const next = (activeIndex + 1) % themes.length;
    localStorage.setItem(THEME_KEY, themes[next].id);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, [activeIndex, themes]);

  const current = themes[activeIndex].bg;
  const next = themes[(activeIndex + 1) % themes.length].bg;
  const label = themes[activeIndex].label;

  // Nothing to toggle between on a locked route. The effect above has already
  // applied the theme, so the control is the only thing that goes away.
  if (themes.length < 2) return null;

  return (
    <button
      onClick={handleClick}
      aria-label={`Theme: ${label}. Click to switch.`}
      className="fixed z-70 cursor-pointer left-12 md:left-[72px]"
      style={{ bottom: 24, width: 20, height: 20, padding: 0, border: "none", background: "none" }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        {/* Current theme — top-left triangle */}
        <polygon points="0,0 20,0 0,20" fill={current} />
        {/* Next theme — bottom-right triangle */}
        <polygon points="20,0 20,20 0,20" fill={next} />
        {/* Border */}
        <rect x="0.75" y="0.75" width="18.5" height="18.5" stroke="rgb(var(--_fg) / 0.3)" strokeWidth="1.5" fill="none" />
      </svg>
    </button>
  );
}
