"use client";

import { useEffect, useState } from "react";
import type { Section } from "@/lib/work";
import { NavList } from "@/components/layout/NavList";

/* Left-rail nav for a case study. Lists the study's own sections (parsed
   from its ## headings) with scroll-spy. Renders via the shared NavList so
   its type/spacing/states match the home nav exactly. */
export function CaseStudyNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const onScroll = () => {
      const line = 160; // a section is "current" once its top passes this
      let current = sections[0]?.id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  const handleSelect = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav>
      <NavList items={sections} active={active ?? ""} onSelect={handleSelect} />
    </nav>
  );
}
