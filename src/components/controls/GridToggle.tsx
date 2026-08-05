"use client";

import { useState, useEffect } from "react";

export function GridToggle() {
  const [active, setActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("show-grid") === "true";
    setActive(stored);

    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  function handleClick() {
    const next = !active;
    setActive(next);
    localStorage.setItem("show-grid", String(next));
  }

  const cols    = isMobile ? 4  : 12;
  const px      = isMobile ? 16 : 40;
  const gap     = isMobile ? 16 : 20;

  return (
    <>
      {/* Grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 99,
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          columnGap: gap,
          padding: `0 ${px}px`,
          opacity: active ? 1 : 0,
          transition: "opacity 300ms ease",
        }}
      >
        {Array.from({ length: cols }).map((_, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between" }}>
            <div style={{ width: 1, height: "100%", background: "rgb(var(--_fg) / 0.12)" }} />
            <div style={{ width: 1, height: "100%", background: "rgb(var(--_fg) / 0.12)" }} />
          </div>
        ))}
      </div>

      {/* Toggle button */}
      <button
        onClick={handleClick}
        aria-label="Toggle grid overlay"
        className="fixed bottom-6 flex items-center justify-center"
        style={{ left: px + 32, zIndex: 100, opacity: active ? 1 : 0.4 }}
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
