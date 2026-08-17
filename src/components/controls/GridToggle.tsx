"use client";

import { useSyncExternalStore, useCallback } from "react";

/* Long enough to read as a draw rather than a fade. */
const DRAW_MS = 1400;

const GRID_KEY = "show-grid";
const GRID_EVENT = "show-grid-change";
/* .98 rather than 768 so a fractional viewport width lands on the same side
   of the breakpoint the old innerWidth < 768 check put it on. */
const MOBILE_MQ = "(max-width: 767.98px)";

/* localStorage and matchMedia are external stores: neither exists during SSR
   and both can change outside React. Reading them through useSyncExternalStore
   with a server snapshot keeps the first paint deterministic without mirroring
   them into state from inside an effect. */
function subscribeGrid(onChange: () => void) {
  window.addEventListener(GRID_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(GRID_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function subscribeMobile(onChange: () => void) {
  const mq = window.matchMedia(MOBILE_MQ);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function GridToggle() {
  const active = useSyncExternalStore(
    subscribeGrid,
    () => localStorage.getItem(GRID_KEY) === "true",
    () => false
  );

  const isMobile = useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_MQ).matches,
    () => false
  );

  /* Write, then announce: the event is what pulls the new value back through
     the store, so the toggle stays the single source of truth. */
  const handleClick = useCallback(() => {
    const next = localStorage.getItem(GRID_KEY) !== "true";
    localStorage.setItem(GRID_KEY, String(next));
    window.dispatchEvent(new Event(GRID_EVENT));
  }, []);

  const cols    = isMobile ? 4  : 12;
  const px      = isMobile ? 16 : 40;
  const gap     = isMobile ? 16 : 20;

  return (
    <>
      {/* Grid overlay. Each line scales from a top origin rather than fading,
          so the set reads as drawing itself down the screen. Easing is a long
          decelerate: quick to commit, slow to settle. */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 99,
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          columnGap: gap,
          padding: `0 ${px}px`,
        }}
      >
        {Array.from({ length: cols }).map((_, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between" }}>
            {[0, 1].map((k) => (
              <div
                key={k}
                style={{
                  width: 1,
                  height: "100%",
                  background: "rgb(var(--_fg) / 0.12)",
                  transformOrigin: "top",
                  transform: active ? "scaleY(1)" : "scaleY(0)",
                  transition: `transform ${DRAW_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Toggle button */}
      <button
        onClick={handleClick}
        aria-label="Toggle grid overlay"
        className="fixed bottom-6 flex items-center justify-center cursor-pointer"
        style={{ left: px, zIndex: 100, opacity: active ? 1 : 0.4 }}
      >
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" className="text-fg">
          <rect x="1"    y="0" width="1.2" height="16" fill="currentColor" />
          <rect x="5.2"  y="0" width="1.2" height="16" fill="currentColor" />
          <rect x="9.4"  y="0" width="1.2" height="16" fill="currentColor" />
          <rect x="13.6" y="0" width="1.2" height="16" fill="currentColor" />
        </svg>
      </button>
    </>
  );
}
