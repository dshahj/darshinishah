"use client";

import { useRef, useCallback } from "react";
import Link from "next/link";

const CHARS = "Darshini Shah".split("");
const RADIUS = 40;

export function BrandName() {
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Already home: intercept and scroll instead of re-navigating. Anywhere
  // else, let the Link handle it so the route is prefetched.
  const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    charRefs.current.forEach((span) => {
      if (!span) return;
      const rect = span.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.sqrt((e.clientX - cx) ** 2 + (e.clientY - cy) ** 2);
      const t = Math.max(0, 1 - dist / RADIUS);
      span.style.filter = `blur(${t * 7}px)`;
      span.style.opacity = String(1 - t * 0.85);
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    charRefs.current.forEach((span) => {
      if (!span) return;
      span.style.transition = "filter 2000ms ease-out, opacity 2000ms ease-out";
      span.style.filter = "blur(0px)";
      span.style.opacity = "1";
    });
  }, []);

  const handleMouseEnter = useCallback(() => {
    charRefs.current.forEach((span) => {
      if (!span) return;
      span.style.transition = "filter 200ms ease-out, opacity 200ms ease-out";
    });
  }, []);

  return (
    <Link
      href="/"
      onClick={handleClick}
      className="fixed top-6 left-4 md:left-[40px] z-9998 cursor-pointer select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      {CHARS.map((char, i) => (
        <span
          key={i}
          ref={(el) => { charRefs.current[i] = el; }}
          style={{
            display: "inline-block",
            fontFamily: "var(--font-inter)",
            fontSize: "16px",
            fontWeight: 500,
            lineHeight: 1.25,
            color: "var(--color--foreground--100)",
            whiteSpace: "pre",
          }}
        >
          {char === " " ? " " : char}
        </span>
      ))}
    </Link>
  );
}
