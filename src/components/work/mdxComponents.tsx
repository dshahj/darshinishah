import type { ComponentProps, ReactNode } from "react";
import { Fragment } from "react";
import { Heading } from "@/components/typography/Heading";
import { Body } from "@/components/typography/Body";
import { Caption } from "@/components/typography/Caption";
import { slugify } from "@/lib/slug";
import { publicFileExists, parseSectionHeading } from "@/lib/work";
import { ZoomableFigure } from "@/components/work/ZoomableFigure";
import { DemoEmbed as Demo } from "@/components/work/DemoEmbed";

/* Flattens a React children tree to its text, so a heading's anchor id
   matches the slug the section parser computes from the raw Markdown. */
export function childrenText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(childrenText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return childrenText((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

/* Maps Markdown elements onto the site's typography system, and adds a
   couple of authoring helpers usable directly inside .mdx bodies:
     <Figure src="/work/slug/x.svg" alt="…" caption="…" />
     <Video src="/work/slug/demo.mp4" caption="…" />
   Media paths are relative to /public. */

/* A media caption — lighter and lower-weight than body text. */
function MediaCaption({ caption }: { caption?: ReactNode }) {
  if (!caption) return null;
  return (
    <figcaption className="font-inter text-[16px] leading-snug font-light text-muted mt-3 block">
      {caption}
    </figcaption>
  );
}

/* Placeholder shown until the real asset arrives, so slots read as
   intentional (labeled gray box) rather than a broken image. */
function MediaSlot({ label }: { label?: string }) {
  return (
    <div className="w-full aspect-video bg-surface flex items-center justify-center">
      <Caption className="text-subtle">
        {label ? `Image ${label}` : "Image"}
      </Caption>
    </div>
  );
}

export function Figure({
  src,
  alt = "",
  caption,
  label,
  cols,
}: {
  src?: string;
  alt?: string;
  caption?: ReactNode;
  /** Figure number, e.g. "0.1" — also used to label an empty slot. */
  label?: string;
  /** Column-span override (e.g. "6" or "8"). Defaults to full width. */
  cols?: string;
}) {
  // Strip a leading "0.1 — " figure number from the caption.
  const displayCaption =
    typeof caption === "string"
      ? caption.replace(/^\s*\d+(?:\.\d+)?\s*—\s*/, "")
      : caption;

  const exists = publicFileExists(src);
  const altText = alt || (typeof caption === "string" ? caption : "");
  // A "<name>-dark.<ext>" sibling, shown on dark themes (see .fig-* in globals).
  const darkSrc = src?.replace(/(\.[a-zA-Z0-9]+)$/, "-dark$1");
  const hasDark = exists && !!darkSrc && publicFileExists(darkSrc);
  const spanClass =
    cols === "6"
      ? "md:col-span-6"
      : cols === "8"
        ? "md:col-span-8"
        : cols === "10"
          ? "md:col-span-10"
          : "md:col-span-full";

  return (
    <figure className={`mt-12 ${spanClass}`}>
      {exists ? (
        hasDark ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={altText} className="fig-light w-full h-auto" loading="lazy" decoding="async" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={darkSrc} alt={altText} className="fig-dark w-full h-auto" loading="lazy" decoding="async" />
          </>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={altText} className="w-full h-auto" loading="lazy" decoding="async" />
        )
      ) : (
        <MediaSlot label={label} />
      )}
      <MediaCaption caption={displayCaption} />
    </figure>
  );
}

/* The semantic layer, rendered as a real code block instead of a screenshot:
   selectable, theme-aware, and legible at any width. Content is the actual
   theme.css definitions; syntax is hand-styled from the site's tokens (no
   highlighter dependency). Baked-content, no-props MDX component (same pattern
   as SurfaceMatrix, since the renderer doesn't evaluate object/array attrs). */
export function SemanticTokenCode() {
  // There is no monospace font in the project (only Eiko + Inter), so use the
  // system mono stack.
  const mono = { fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace' };
  const cm = (t: string) => <span className="text-subtle">{t}</span>; // comment
  const kw = (t: string) => <span className="text-fg">{t}</span>; // name / selector
  const mu = (t: string) => <span className="text-muted">{t}</span>; // punctuation / fn
  const hx = (t: string) => <span style={{ color: "#8BABD6" }}>{t}</span>; // hex value

  const lines: ReactNode[] = [
    <>{kw(":root")} {mu("{")}</>,
    <>{"  "}{cm("/* one definition · both themes; names describe role, not value */")}</>,
    <>{"  "}{kw("--ink-surface-default")}{mu(": light-dark(")}{hx("#FFFFFF")}{mu(", ")}{hx("#121212")}{mu(");")}</>,
    <>{"  "}{kw("--ink-border-subtle")}{mu(": light-dark(")}{hx("#DEDFDF")}{mu(", ")}{hx("#2B2A2A")}{mu(");")}</>,
    <>{"  "}{kw("--ink-text-default")}{mu(": light-dark(")}{hx("#1A1A1A")}{mu(", ")}{hx("#EDEDED")}{mu(");")}</>,
    <>{"  "}{kw("--ink-text-subtle")}{mu(": light-dark(")}{hx("#656B6B")}{mu(", ")}{hx("#A7AAAA")}{mu(");")}</>,
    <>{"  "}{kw("--ink-link-default")}{mu(": light-dark(")}{hx("#285DA3")}{mu(", ")}{hx("#8BABD6")}{mu(");")}</>,
    <>{mu("}")}</>,
    <>{" "}</>,
    <>{kw(".card")} {mu("{")}</>,
    <>{"  "}{kw("background")}{mu(": var(")}{kw("--ink-surface-default")}{mu(");")}</>,
    <>{"  "}{kw("border")}{mu(": 1px solid var(")}{kw("--ink-border-subtle")}{mu(");")}</>,
    <>{"  "}{kw("color")}{mu(": var(")}{kw("--ink-text-default")}{mu(");")}</>,
    <>{mu("}")}</>,
  ];

  return (
    <figure className="mt-12 md:col-span-8">
      <div className="overflow-hidden rounded border border-border bg-surface">
        <div className="border-b border-border px-4 py-3">
          <span className="text-caption text-subtle">theme.css</span>
        </div>
        <pre className="overflow-x-auto px-4 py-4 text-[13px] leading-[1.7]" style={mono}>
          <code>
            {lines.map((ln, i) => (
              <Fragment key={i}>
                {ln}
                {"\n"}
              </Fragment>
            ))}
          </code>
        </pre>
      </div>
      <MediaCaption caption="The semantic layer, in code. One definition per token; names describe role, not value, and light-dark() carries both themes." />
    </figure>
  );
}

/* Callout for the framing challenge — a full-width divider line above, then
   the quote-treated statement. */
export function Challenge({ children }: { children?: ReactNode }) {
  return (
    <>
      <div className="mt-16 border-t border-border md:col-span-full" />
      <div className="challenge-end mt-6 md:col-span-8">
        <Caption as="p" className="text-subtle uppercase tracking-[0.08em] mb-3">
          The goal
        </Caption>
        <p className="text-h2 text-fg">{children}</p>
      </div>
    </>
  );
}

/* A caption-style kicker used inline in the prose column — the same label
   pattern as the Challenge kicker ("THE GOAL"). The `.essay-eyebrow + *` rule
   in globals.css pulls the paragraph below it close (spacing-3). */
export function Eyebrow({ children }: { children?: ReactNode }) {
  return (
    <Caption
      as="p"
      className="essay-eyebrow text-subtle uppercase tracking-[0.08em] mt-12 md:col-span-6"
    >
      {children}
    </Caption>
  );
}

/* Closing statement that ends the case study. */
export function Closing({ children }: { children?: ReactNode }) {
  return (
    <div className="mt-24 border-t border-border pt-10 md:col-span-full">
      <Heading level={2} className="text-fg max-w-[760px]">
        {children}
      </Heading>
    </div>
  );
}

export function Video({
  src,
  caption,
  poster,
  label,
}: {
  src?: string;
  caption?: ReactNode;
  poster?: string;
  label?: string;
}) {
  return (
    <figure className="mt-12 md:col-span-full">
      {publicFileExists(src) ? (
        <video
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          className="w-full h-auto bg-surface"
        />
      ) : (
        <MediaSlot label={label} />
      )}
      <MediaCaption caption={caption} />
    </figure>
  );
}

/* A comparison matrix drawn from theme variables (borders, fg, muted) so it
   re-colors itself in every theme instead of being a baked-in image. Yes/no
   marks use fixed semantic green/red (legible on both black and white). A cell
   is a string (text), a boolean (✓/✗), or { yes, note } (mark + note text).
   Our MDX renderer doesn't evaluate array/object attributes, so data-heavy
   matrices are authored as a small wrapper component (see SurfaceMatrix) and
   used in MDX with no props. */
type MatrixCell = string | boolean | { yes: boolean; note?: string };

function Mark({ yes }: { yes: boolean }) {
  return yes ? (
    <span className="text-[#22c55e]" aria-label="Yes">✓</span>
  ) : (
    <span className="text-[#ef4444]" aria-label="No">✗</span>
  );
}

function CellContent({ value }: { value: MatrixCell }) {
  if (typeof value === "boolean") return <Mark yes={value} />;
  if (value && typeof value === "object") {
    return (
      <span className="inline-flex items-baseline gap-1.5">
        <Mark yes={value.yes} />
        {value.note && <span className="text-muted">{value.note}</span>}
      </span>
    );
  }
  return <span className="text-muted">{value}</span>;
}

export function Matrix({
  columns = [],
  rows = [],
  caption,
}: {
  columns?: string[];
  rows?: { label: string; cells: MatrixCell[] }[];
  caption?: ReactNode;
}) {
  const displayCaption =
    typeof caption === "string"
      ? caption.replace(/^\s*\d+(?:\.\d+)?\s*—\s*/, "")
      : caption;

  return (
    <figure className="mt-12 md:col-span-full">
      <div className="overflow-x-auto border border-border">
        <table className="w-full min-w-[900px] border-collapse text-left align-top">
          <thead>
            <tr>
              <th className="border-b border-border px-4 py-3" />
              {columns.map((c) => (
                <th
                  key={c}
                  scope="col"
                  className="w-1/6 border-b border-l border-border px-4 py-3 text-body-sm font-medium text-fg align-bottom"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} className={i > 0 ? "border-t border-border" : ""}>
                <th
                  scope="row"
                  className="px-4 py-3 text-body-sm font-medium text-fg align-top"
                >
                  {row.label}
                </th>
                {row.cells.map((cell, j) => (
                  <td
                    key={j}
                    className="border-l border-border px-4 py-3 text-body-sm text-muted align-top"
                  >
                    <CellContent value={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {displayCaption && (
        <figcaption className="font-inter text-[16px] leading-snug font-light text-muted mt-3 block">
          {displayCaption}
        </figcaption>
      )}
    </figure>
  );
}

/* The Surface Taxonomy matrix — five AI-generated formats compared across every
   attribute that decides where a team should ship. Edit the data here. */
const SURFACE_FORMATS = [
  "Live Artifacts",
  "Local Server Artifacts",
  "File-based Artifacts",
  "Widgets",
  "MCP Apps",
];

const SURFACE_ROWS: { label: string; cells: MatrixCell[] }[] = [
  {
    label: "Description",
    cells: [
      "Dashboards stored in Cowork that refresh with current data every time you open them.",
      "Interactive web pages you open in a browser next to the chat.",
      "Static documents (markdown or PDF) for reading and sharing.",
      "Interactive tools rendered inline in chat that disappear when you close the conversation.",
      "HTML pages that render as embedded iframes directly inside the Claude chat window.",
    ],
  },
  { label: "Terminal", cells: [false, { yes: true, note: "opens in external browser" }, false, false, false] },
  { label: "Claude Chat", cells: [false, true, true, true, true] },
  { label: "Claude Cowork", cells: [true, true, false, true, true] },
  { label: "Claude Code", cells: [false, true, false, false, false] },
  {
    label: "Available outside of session?",
    cells: [
      { yes: true, note: "stored in Live artifacts (Cowork)" },
      { yes: false, note: "only within session" },
      { yes: true, note: "stored in Artifacts (Chat)" },
      { yes: false, note: "only within session" },
      { yes: false, note: "only within session" },
    ],
  },
  {
    label: "Sharability",
    cells: [
      false,
      false,
      { yes: true, note: "with enterprise plan" },
      "N/A",
      "N/A",
    ],
  },
  {
    label: "User-controlled versioning",
    cells: [
      { yes: true, note: "each change is versioned; users navigate between versions" },
      { yes: false, note: "no versioning" },
      { yes: false, note: "no versioning" },
      { yes: false, note: "no versioning" },
      { yes: false, note: "no versioning" },
    ],
  },
  { label: "Placement", cells: ["Canvas", "Canvas", "Canvas", "Within conversation", "Within conversation"] },
  { label: "Interactivity", cells: [true, true, { yes: false, note: "read only" }, true, true] },
  { label: "Read Carta data", cells: [true, true, false, true, true] },
  {
    label: "Write to Carta",
    cells: [true, true, false, "N/A", { yes: true, note: "possible, but currently read-only experiences" }],
  },
  {
    label: "Use cases",
    cells: [
      "Dashboards, information updated frequently",
      "Reviewing large data sets before finalizing",
      "",
      "Forms, question trees",
      "Carta data / app integration",
    ],
  },
];

export function SurfaceMatrix() {
  return (
    <Matrix
      caption="4.0 — The five formats, compared."
      columns={SURFACE_FORMATS}
      rows={SURFACE_ROWS}
    />
  );
}

export const mdxComponents = {
  h1: (props: ComponentProps<"h1">) => (
    <Heading level={1} className="text-fg mt-16 mb-4">
      {props.children}
    </Heading>
  ),
  // Section boundary — an anchored divider. The label lives in the nav
  // rail, so it's kept here only as an accessible (sr-only) heading. A
  // heading may carry a short nav label after a pipe (`## Approach 01 |
  // Skill Library`); the anchor id tracks the title so it stays stable.
  h2: (props: ComponentProps<"h2">) => {
    const { title } = parseSectionHeading(childrenText(props.children));
    const id = slugify(title);
    return (
      <div
        id={id}
        className="section-divider border-t border-border mt-16 scroll-mt-[140px] first:mt-0 first:border-t-0 md:col-span-full"
      >
        <h2 className="sr-only">{title}</h2>
      </div>
    );
  },
  // Section title within the body.
  h3: (props: ComponentProps<"h3">) => (
    <Heading level={2} className="text-fg mt-16 md:col-span-8">
      {props.children}
    </Heading>
  ),
  // Sub-heading — Eiko, slightly smaller than a section title.
  h4: (props: ComponentProps<"h4">) => (
    <Heading level={3} className="text-fg mt-12 md:col-span-6">
      {props.children}
    </Heading>
  ),
  p: (props: ComponentProps<"p">) => (
    <Body className="text-fg-66 mt-6 md:col-span-6">{props.children}</Body>
  ),
  ul: (props: ComponentProps<"ul">) => (
    <ul className="text-body text-fg-66 list-disc pl-6 mt-6 flex flex-col gap-2 md:col-span-6">
      {props.children}
    </ul>
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol className="text-body text-fg-66 list-decimal pl-6 mt-6 flex flex-col gap-2 md:col-span-6">
      {props.children}
    </ol>
  ),
  li: (props: ComponentProps<"li">) => <li>{props.children}</li>,
  a: (props: ComponentProps<"a">) => (
    <a
      {...props}
      className="text-fg link"
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
    />
  ),
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote className="border-l-2 border-border pl-6 mt-8 text-fg md:col-span-6">
      {props.children}
    </blockquote>
  ),
  hr: () => <hr className="border-t border-border mt-16 md:col-span-full" />,
  strong: (props: ComponentProps<"strong">) => (
    <strong className="text-fg font-medium">{props.children}</strong>
  ),
  img: (props: ComponentProps<"img">) => (
    <Figure src={props.src as string} alt={props.alt} />
  ),
  Figure,
  ZoomableFigure,
  Demo,
  Matrix,
  SurfaceMatrix,
  SemanticTokenCode,
  Video,
  Challenge,
  Closing,
  Eyebrow,
};

/* Article variant: same body treatment, but `##` renders as a *visible*
   section title (Eiko, 32px) rather than the case study's nav-only sr-only
   label. spacing-16 above, spacing-4 below (the `.essay-heading + *` rule in
   globals.css gives the following paragraph a 16px top gap). */
export const writingMdxComponents = {
  ...mdxComponents,
  h2: (props: ComponentProps<"h2">) => {
    // Heading may carry a short TOC label after a pipe; anchor on the full
    // title (matching getSections). The part before the colon becomes an
    // eyebrow, the part after becomes the section title ("Layer one:
    // foundations…" → eyebrow "Layer one" + title "Foundations…").
    const { title } = parseSectionHeading(childrenText(props.children));
    const id = slugify(title);
    const colon = title.indexOf(":");
    const eyebrow = colon === -1 ? null : title.slice(0, colon).trim();
    const rest = colon === -1 ? title : title.slice(colon + 1).trim();
    const heading = rest.charAt(0).toUpperCase() + rest.slice(1);
    return (
      <div
        id={id}
        className="essay-heading mt-16 scroll-mt-[140px] first:mt-0 md:col-span-8"
      >
        {eyebrow && (
          <Caption as="p" className="text-subtle uppercase tracking-[0.08em] mb-3">
            {eyebrow}
          </Caption>
        )}
        <h2 className="text-section-title text-fg">{heading}</h2>
      </div>
    );
  },
};
