/* The ordered list of work / case studies shown on the home grid. Kept in a
   plain module so both the client WorkGrid and the server case study page
   (for its "next case study" link) can read it. Not every tile has an MDX
   file yet; those pages are still to be written. */

export interface WorkTile {
  slug: string;
  name: string;
  year: string;
  claim: string;
}

export const WORK_TILES: WorkTile[] = [
  {
    slug: "ink-ai-ecosystem",
    name: "Designing Ink for the AI Ecosystem",
    year: "2025",
    claim: "Repositioning a design system from a tool for designers into the operational layer for AI-generated UI",
  },
  {
    slug: "docs-platform",
    name: "Ink Documentation Platform Redesign",
    year: "2025",
    claim: "Turning scattered wiki pages into a structured, searchable knowledge base for 100+ engineers and designers",
  },
  {
    slug: "dark-mode-tokens",
    name: "Token Architecture & Dark Mode",
    year: "2024",
    claim: "A multi-brand token system and dark mode that ships across web, iOS, and Android from a single source",
  },
  {
    slug: "adaptive-insights",
    name: "Adaptive Insights & Acquisitions Playbook",
    year: "2018–2024",
    claim: "A cross-product design playbook that unified six acquired products into a coherent Workday experience",
  },
];
