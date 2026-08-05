/* Shared nav model, used by both the client home Nav (scroll-spy) and
   the server-rendered CaseStudyNav (cross-page links). Kept in a plain
   module so it can be imported from server components too. */
export const NAV_ITEMS = [
  { id: "intro", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "writing", label: "Writing" },
  { id: "values", label: "Values" },
  { id: "background", label: "Background" },
  { id: "references", label: "References" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
