"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Heading } from "@/components/typography/Heading";
import { Body } from "@/components/typography/Body";

const AUDIENCES: {
  id: string;
  label: string;
  variant: "display" | "body";
  content: string;
}[] = [
  {
    id: "anyone",
    label: "For anyone",
    variant: "display",
    content: "Hello, I am a staff designer building design systems for an AI-native world.",
  },
  {
    id: "recruiters",
    label: "Recruiter",
    variant: "display",
    content: "I'm a staff designer with 10 years of experience across platform and product design. I co-founded Canvas at Workday, and I currently lead Ink at Carta.",
  },
  {
    id: "directors",
    label: "Design Director",
    variant: "display",
    content: "I lead systems work across engineering, brand, and product, and I take pride in my craft. I write production code, mentor designers, and thrive in ambiguity.",
  },
  {
    id: "designers",
    label: "Product Designers",
    variant: "display",
    content: "I'm a systems designer with a high bar and no preciousness about it. The system exists to serve your work, and I'd rather pair on a hard problem than police a guideline.",
  },
  {
    id: "engineers",
    label: "Engineers",
    variant: "display",
    content: "I won't hand you a Figma file and disappear. I shipped most of Carta's dark mode myself, engineering reviewed and merged it, and I coded this site from scratch in Next.js.",
  },
];

const FADE = "linear-gradient(to {dir}, var(--color--background--100) 30%, transparent)";

export function AudienceSelector() {
  const [active, setActive] = useState("anyone");
  const [showLeft, setShowLeft]   = useState(false);
  const [showRight, setShowRight] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const updateFades = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 1);
    setShowRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateFades();
    el.addEventListener("scroll", updateFades, { passive: true });
    window.addEventListener("resize", updateFades);
    return () => {
      el.removeEventListener("scroll", updateFades);
      window.removeEventListener("resize", updateFades);
    };
  }, [updateFades]);

  const activeAudience = AUDIENCES.find((a) => a.id === active)!;

  return (
    <div>
      <div className="relative mb-8">
        <div
          ref={scrollRef}
          className="flex flex-nowrap overflow-x-auto no-scrollbar gap-4 md:flex-wrap"
        >
          {AUDIENCES.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`text-caption text-fg transition-opacity cursor-pointer shrink-0 md:shrink ${
                active === id ? "opacity-100" : "opacity-[0.5]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          className="md:hidden absolute left-0 top-0 bottom-0 w-16 pointer-events-none transition-opacity duration-200"
          style={{ background: FADE.replace("{dir}", "right"), opacity: showLeft ? 1 : 0 }}
        />
        <div
          className="md:hidden absolute right-0 top-0 bottom-0 w-16 pointer-events-none transition-opacity duration-200"
          style={{ background: FADE.replace("{dir}", "left"), opacity: showRight ? 1 : 0 }}
        />
      </div>

      {activeAudience.variant === "display" ? (
        <Heading level={1} className="text-fg">
          {activeAudience.content}
        </Heading>
      ) : (
        <Body size="lg" className="text-fg">
          {activeAudience.content}
        </Body>
      )}
    </div>
  );
}
