"use client";

import { useState, useEffect, useMemo } from "react";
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

function applyTheme(id: string, persist = true) {
  THEMES.forEach((t) => document.body.classList.remove(t.id));
  document.body.classList.add(id);
  if (persist) localStorage.setItem("theme", id);
}

export function ThemePicker() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isLightOnly = LIGHT_ONLY_PATHS.has(pathname);

  // The full palette lives on the home page; every other page is limited
  // to white and black. A light-only route offers just white, which the
  // effect below coerces to without persisting, so a stored preference
  // survives the visit.
  const themes = useMemo(() => {
    if (isLightOnly) return THEMES.filter((t) => t.id === "theme--16");
    return isHome ? THEMES : THEMES.filter((t) => NEUTRAL_IDS.has(t.id));
  }, [isHome, isLightOnly]);

  // Default is dark: start on Black until a stored preference loads.
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, themes.findIndex((t) => t.id === "theme--00"))
  );

  useEffect(() => {
    const stored = localStorage.getItem("theme") ?? "theme--00";
    let idx = themes.findIndex((t) => t.id === stored);

    // Stored theme isn't offered here (e.g. a color picked on home, now on a
    // case study). Coerce to a neutral — every colored theme is dark, so map
    // to Black — and DON'T persist, so the home preference survives the trip.
    if (idx === -1) {
      idx = Math.max(
        0,
        themes.findIndex((t) => t.id === "theme--00")
      );
      applyTheme(themes[idx].id, false);
    } else {
      applyTheme(themes[idx].id, false);
    }
    setActiveIndex(idx);
  }, [themes]);

  function handleClick() {
    const next = (activeIndex + 1) % themes.length;
    applyTheme(themes[next].id, true);
    setActiveIndex(next);
  }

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
