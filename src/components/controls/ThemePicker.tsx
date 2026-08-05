"use client";

import { useState, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";

const THEMES = [
  { id: "theme--16", bg: "rgb(255 255 255)", label: "White"      },
  { id: "theme--07", bg: "rgb(157 68 51)",   label: "Terracotta" },
  { id: "theme--02", bg: "rgb(24 41 56)",    label: "Blue"       },
  { id: "theme--03", bg: "rgb(46 50 72)",    label: "Purple"     },
  { id: "theme--00", bg: "rgb(0 0 0)",       label: "Black"      },
];

// Only these two are offered off the home page.
const NEUTRAL_IDS = new Set(["theme--16", "theme--00"]);

function applyTheme(id: string, persist = true) {
  THEMES.forEach((t) => document.body.classList.remove(t.id));
  document.body.classList.add(id);
  if (persist) localStorage.setItem("theme", id);
}

export function ThemePicker() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // The full palette lives on the home page; every other page is limited
  // to white and black.
  const themes = useMemo(
    () => (isHome ? THEMES : THEMES.filter((t) => NEUTRAL_IDS.has(t.id))),
    [isHome]
  );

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

  return (
    <button
      onClick={handleClick}
      aria-label={`Theme: ${label}. Click to switch.`}
      className="fixed z-70 cursor-pointer left-4 md:left-[40px]"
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
