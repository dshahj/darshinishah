/* The ordered list of work / case studies shown on the home grid. Kept in a
   plain module so both the client WorkGrid and the server case study page
   (for its "next case study" link) can read it. Not every tile has an MDX
   file yet; those pages are still to be written. */

export interface WorkTile {
  slug: string;
  name: string;
  year: string;
  claim: string;
  /** Explicit grid-tile image, when it differs from the case study hero
      (e.g. a hero that is an interactive demo rather than an image). */
  tileImage?: string;
}

export const WORK_TILES: WorkTile[] = [
  {
    slug: "ink-ai-ecosystem",
    name: "Designing Ink for the AI Ecosystem",
    year: "2025",
    claim: "Repositioning a design system from a tool designers use into the one AI tools build with.",
  },
  {
    slug: "docs-platform",
    name: "Ink Documentation Platform Redesign",
    year: "2025",
    claim: "Cutting a 330-page docs site to 125 so people and machines read one source of truth.",
  },
  {
    slug: "dark-mode-tokens",
    name: "Token Architecture & Dark Mode",
    year: "2024",
    claim: "Rebuilding Ink's token foundation so a theme is a configuration rather than a project.",
    tileImage: "/work/dark-mode-tokens/herotile-finalinkcaptable-dark.svg",
  },
  {
    slug: "adaptive-insights",
    name: "Canvas at Workday Scale",
    year: "2016–2024",
    claim: "Founding Workday's design system, scaling it to 150+ designers, and proving it against a $1.55B acquisition.",
  },
];
