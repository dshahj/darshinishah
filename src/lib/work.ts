import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { slugify } from "@/lib/slug";

/* Case studies live as one .mdx file per project in src/content/work/.
   YAML frontmatter carries the metadata (title, year, role, hero…);
   the Markdown body is the case study itself. This module reads those
   files at build time for the detail pages and the work listing. */

const WORK_DIR = path.join(process.cwd(), "src/content/work");

export interface WorkMeta {
  slug: string;
  title: string;
  /** Tagline shown under the title. */
  subtitle?: string;
  year: string;
  company?: string;
  role?: string;
  /** Collaborators, one per line, shown in the case study header. */
  team?: string[];
  /** Timeline & status line, shown in the case study header. */
  timeline?: string;
  /** Live site URL, linked from the subtitle when present. */
  liveUrl?: string;
  /** Path under /public, e.g. "/work/ink-ai-ecosystem/hero.png". */
  hero?: string;
  /** A live embedded demo used as the hero (desktop only). */
  heroDemo?: string;
  /** Static poster for a demo hero: shown while the iframe loads and, below the
      tablet width, in place of it (mobile never loads the embed). */
  heroPoster?: string;
  /** Optional caption shown beneath the hero. */
  heroCaption?: string;
  /** Lower numbers sort first in the work grid. */
  order?: number;
}

/* True when a /public-relative asset (e.g. "/work/.../hero.png") exists on
   disk. Lets figures and heroes fall back to a placeholder until the real
   image is added. */
export function publicFileExists(src?: string): boolean {
  if (!src || !src.startsWith("/")) return false;
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

export interface WorkEntry {
  meta: WorkMeta;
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

export function getWorkSlugs(): string[] {
  if (!fs.existsSync(WORK_DIR)) return [];
  return fs
    .readdirSync(WORK_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getWorkEntry(slug: string): WorkEntry | null {
  const file = path.join(WORK_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = splitFrontmatter(raw);
  return { meta: { slug, ...(data as Partial<WorkMeta>) } as WorkMeta, content };
}

export interface Section {
  id: string;
  label: string;
}

/* Split a section heading into its visible title and its short nav label.
   Authors may append a short TOC label after a pipe — `## Full Title | Short` —
   so the article shows the full heading while the rail stays terse. The anchor
   id is always derived from the title, so it matches whether it's computed here
   or by the MDX h2 renderer. */
export function parseSectionHeading(raw: string): { title: string; label: string } {
  const idx = raw.indexOf("|");
  if (idx === -1) {
    const t = raw.trim();
    return { title: t, label: t };
  }
  return { title: raw.slice(0, idx).trim(), label: raw.slice(idx + 1).trim() };
}

/* The case study's own table of contents, parsed from its `## ` headings.
   Drives the left-rail nav; the same slugs are applied as anchor ids by
   the MDX h2 renderer. */
export function getSections(content: string): Section[] {
  const sections: Section[] = [];
  const re = /^##[^#\S]+(.+?)\s*$/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content)) !== null) {
    const { title, label } = parseSectionHeading(m[1]);
    sections.push({ id: slugify(title), label });
  }
  return sections;
}

export function getAllWork(): WorkMeta[] {
  return getWorkSlugs()
    .map((slug) => getWorkEntry(slug))
    .filter((e): e is WorkEntry => e !== null)
    .map((e) => e.meta)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}
