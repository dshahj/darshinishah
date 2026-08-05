/* Turns a section label into a stable anchor id. Shared by the section
   parser (work.ts) and the MDX h2 renderer so the nav links and the
   in-content anchors always resolve to the same id. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
