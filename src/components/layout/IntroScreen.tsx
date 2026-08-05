"use client";

import { useState, useEffect } from "react";

type Phase = "hidden" | "visible" | "exiting" | "done";

export function IntroScreen() {
  const [phase, setPhase] = useState<Phase>("hidden");
  const [paddingLeft, setPaddingLeft] = useState("40px");

  useEffect(() => {
    const updatePadding = () =>
      setPaddingLeft(window.innerWidth < 768 ? "16px" : "40px");
    updatePadding();
    window.addEventListener("resize", updatePadding);

    // Double RAF ensures the hidden state is painted before the entrance begins
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setPhase("visible"));
    });

    // 700ms entrance + 800ms hold = 1500ms before exit
    const exitTimer = setTimeout(() => setPhase("exiting"), 1500);
    const doneTimer = setTimeout(() => setPhase("done"), 2400);

    return () => {
      window.removeEventListener("resize", updatePadding);
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isVisible = phase === "visible" || phase === "exiting";
  const isExiting = phase === "exiting";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "var(--color--background--100)",
        display: "flex",
        alignItems: "center",
        paddingLeft,
        opacity: isExiting ? 0 : 1,
        transition: isExiting ? "opacity 0.9s ease-in-out" : "none",
        pointerEvents: isExiting ? "none" : "auto",
      }}
    >
      <h1
        className="text-h1"
        style={{
          color: "var(--color--foreground--100)",
          margin: 0,
          opacity: isVisible ? 1 : 0,
          letterSpacing: isVisible ? "-0.015em" : "0.06em",
          transform: isExiting ? "translateY(-72px)" : "translateY(0)",
          transition: isExiting
            ? "transform 0.9s cubic-bezier(0.4, 0, 0.2, 1)"
            : "opacity 0.7s ease, letter-spacing 0.7s ease",
        }}
      >
        darshini shah
      </h1>
    </div>
  );
}
