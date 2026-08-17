import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";

/* Articles live as one .mdx file per piece in src/content/writing/.
   YAML frontmatter carries the metadata; the Markdown body is the article. */

const WRITING_DIR = path.join(process.cwd(), "src/content/writing");

export interface WritingMeta {
  slug: string;
  title: string;
  /** ISO date, e.g. "2026-07-29". */
  date?: string;
  /** One-paragraph summary, shown under the title and on the home page. */
  excerpt?: string;
  /** Slug of the case study this piece draws on, shown in the article footer.
      Falls back to the first tile in WORK_TILES when unset. */
  related?: string;
}

export interface WritingEntry {
  meta: WritingMeta;
  content: string;
}

function splitFrontmatter(raw: string): {
  data: Record<string, unknown>;
  content: string;
} {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return { data: {}, content: raw };
  const data = (parseYaml(match[1]) as Record<string, unknown>) ?? {};
  return { data, content: match[2] };
}

export function getWritingSlugs(): string[] {
  if (!fs.existsSync(WRITING_DIR)) return [];
  return fs
    .readdirSync(WRITING_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getWritingEntry(slug: string): WritingEntry | null {
  const file = path.join(WRITING_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = splitFrontmatter(raw);
  return {
    meta: { slug, ...(data as Partial<WritingMeta>) } as WritingMeta,
    content,
  };
}

/** All articles, newest first. */
export function getAllWriting(): WritingMeta[] {
  return getWritingSlugs()
    .map((slug) => getWritingEntry(slug))
    .filter((e): e is WritingEntry => e !== null)
    .map((e) => e.meta)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

/** Format an ISO date as e.g. "July 2026". */
export function formatWritingDate(date?: string): string {
  if (!date) return "";
  const [y, m] = date.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  if (!y || !m) return date;
  return `${months[m - 1]} ${y}`;
}
