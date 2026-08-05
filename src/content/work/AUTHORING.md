# Case study authoring guide

Every `.mdx` in this folder becomes `/work/<filename>`. All layout, spacing, and
typography live in the template — you only write content. Match the element
conventions below and the four case studies will render identically.

## What the template does automatically (never re-request these)

- **Full-bleed hero** from the `hero:` frontmatter (gray placeholder if the file
  is missing).
- **Fixed "Work" back-link** top-left, fades in on scroll.
- **Sticky left nav rail**, built automatically from your `##` section headings.
- **Header block** — title, subtitle, and a Role / Team / Timeline list.
- **Body grid** — prose sits in a 6-col column, figures/dividers go full-bleed,
  visible section titles span 8 cols.
- **Divider rhythm** — 64px above a section, 24px below it. Uniform everywhere.
- **"Next case study"** block at the bottom, auto-cycling in `WORK_TILES` order
  (`src/lib/workTiles.ts`) — add the slug there so the chain resolves.
- **Black/white theme picker** (color swatches are home-only).

## Frontmatter

```yaml
---
title: "Designing Ink for the AI Ecosystem"
subtitle: "One-sentence positioning line, shown under the title."
company: "Carta"
year: "2025"
order: 2                       # sort order on the home grid
role: "What you owned vs. what others did."
team:
  - "Name, Role"
  - "Name, Role"
timeline: "2025, live in production."
hero: "/work/<slug>/hero.png"  # relative to /public
---
```

## Body elements

| You write | Renders as |
|---|---|
| `## Overview` | Section boundary + **nav rail label** (invisible in body). |
| `## Approach 01 \| Skill Library` | Same, but the rail shows the short label after the `\|`; the anchor keeps the full title. |
| `### Skill Library` | **Visible** section title (Eiko, 32→40px, 8 cols). |
| `#### What I did.` | Sub-heading (Eiko, smaller). |
| paragraph | Body text, 6-col column. |
| `- item` / `1. item` | List, 6-col column. |
| `<Figure src="…" caption="0.1 — …" />` | Full-bleed figure. The leading `0.1 —` is stripped from the shown caption. |
| `<Video src="…" caption="…" />` | Full-bleed video. |
| `<Challenge>…</Challenge>` | "THE GOAL" kicker + large statement. |
| `<Eyebrow>Challenges</Eyebrow>` | Caption-style kicker (uppercase) above a block. |
| `<Closing>…</Closing>` | Full-width closing statement to end the study. |

## Heading hierarchy — one h2 per section

**Only the section heading is h2; every other subheading is h3.** Under each
`##`, the FIRST `###` is the section heading (renders large, `text-h2`). Every
later subheading in that same section must be `####` (renders `text-h3`). Never
leave two `###` inside one section. Sections whose items are all peers
(Challenges, Reflections) skip `###` entirely — they use `####` items under an
`<Eyebrow>` label.

## Two footguns

1. **`<Challenge>` and `<Closing>` content must be on ONE line.** If it spans
   multiple lines, MDX wraps it in a `<p>` and the large type breaks.
2. **Figure captions** use the `"0.1 — caption"` format; the number is only a
   label and is stripped before display.

## Section skeleton (copy this to stay consistent across all four)

```mdx
## Overview

Opening framing paragraph.

## Highlights

<Figure src="/work/<slug>/fig-0-1.png" caption="0.1 — Caption." />

## Background

### A visible section title.

Paragraph.

#### A sub-heading.

Paragraph.

<Challenge>One-line goal statement — keep it on a single line.</Challenge>

## Challenges

<Eyebrow>Challenges</Eyebrow>

#### First problem.

Paragraph.

## Approach 01 | Skill Library

### Skill Library

#### What I did.

Paragraph.

## Impact

### What changed.

Paragraph.

## Reflections

#### A takeaway.

Paragraph.
```
