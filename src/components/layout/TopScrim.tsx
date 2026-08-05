/* Top scrim — a fixed, theme-aware gradient that fades the page background to
   transparent over the top ~160px. Content scrolls *under* it and dissolves
   instead of hard-colliding with the fixed back-link / brand. No border, no
   solid bar. Sits above page content but below the back-link (z-70) and the
   brand (z-9998). pointer-events-none so it never intercepts clicks. */
export function TopScrim() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-60 h-32 md:h-40"
      style={{
        background:
          "linear-gradient(to bottom, rgb(var(--_bg)) 0%, rgb(var(--_bg) / 0.85) 32%, rgb(var(--_bg) / 0) 100%)",
      }}
    />
  );
}
