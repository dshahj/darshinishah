import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  getWorkSlugs,
  getWorkEntry,
  getSections,
  publicFileExists,
} from "@/lib/work";
import { WORK_TILES } from "@/lib/workTiles";
import { mdxComponents } from "@/components/work/mdxComponents";
import { DemoEmbed as Demo } from "@/components/work/DemoEmbed";
import { CaseStudyNav } from "@/components/work/CaseStudyNav";
import { CaseStudyWorkLink } from "@/components/work/CaseStudyWorkLink";
import { TopScrim } from "@/components/layout/TopScrim";
import { ArticleBar } from "@/components/layout/ArticleBar";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/typography/Heading";
import { Body } from "@/components/typography/Body";
import { ThemePicker } from "@/components/controls/ThemePicker";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getWorkEntry(slug);
  if (!entry) return {};
  return {
    title: `${entry.meta.title} — Darshini Shah`,
    description: entry.meta.subtitle,
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const entry = getWorkEntry(slug);
  if (!entry) notFound();

  const { meta, content } = entry;
  const sections = getSections(content);
  // "Next" follows the work grid order (not just the case studies with content
  // yet), so it advances to the next project even before its page is written.
  const tileIndex = WORK_TILES.findIndex((t) => t.slug === slug);
  const next =
    tileIndex >= 0 && WORK_TILES.length > 1
      ? WORK_TILES[(tileIndex + 1) % WORK_TILES.length]
      : undefined;
  const metaRows = [
    { label: "Role", lines: meta.role ? [meta.role] : [] },
    { label: "Team", lines: meta.team ?? [] },
    { label: "Timeline", lines: meta.timeline ? [meta.timeline] : [] },
  ].filter((r) => r.lines.length > 0);

  // Hero dark variant: "<name>-dark.<ext>", shown on dark themes (see .fig-* CSS).
  const heroIsVideo = /\.(mp4|webm|mov|m4v)$/i.test(meta.hero ?? "");
  const heroDark = meta.hero?.replace(/(\.[a-zA-Z0-9]+)$/, "-dark$1");
  const heroHasDark = !heroIsVideo && !!heroDark && publicFileExists(heroDark);
  // Safari HEVC-alpha sibling ("<name>.mov"), offered before the WebM/MP4.
  const heroMov = meta.hero?.replace(/\.(webm|mp4|m4v)$/i, ".mov");
  const heroHasMov =
    heroIsVideo && !!heroMov && heroMov !== meta.hero && publicFileExists(heroMov);
  const heroVideoType = /\.webm$/i.test(meta.hero ?? "")
    ? "video/webm"
    : /\.(mp4|m4v)$/i.test(meta.hero ?? "")
      ? "video/mp4"
      : undefined;

  return (
    <>
      {/* Fixed gradient scrim so content dissolves under the header on scroll */}
      <TopScrim />
      {/* Work back-link — hidden on the hero, fades in on scroll */}
      <CaseStudyWorkLink />
      {/* Phone: back-link always pinned, sections behind the hamburger */}
      <ArticleBar backHref="/#work" backLabel="Work" sections={sections} />

      <main data-slug={slug}>
        {/* Hero — 10 cols, centered horizontally, with generous top/bottom
            padding; shown complete on the theme background, not full-bleed. */}
        <div className="grid grid-cols-1 px-4 py-[80px] md:grid-cols-12 md:gap-[20px] md:px-[40px] md:py-[120px]">
          <div className="col-span-full md:col-start-2 md:col-span-10">
            {meta.heroDemo ? (
              /* The live product as the hero. DemoEmbed handles the desktop
                 iframe, the loading poster, and the mobile poster fallback. */
              <Demo
                src={meta.heroDemo}
                title="Ink UI Kit demo"
                heading="Interactive demo"
                caption={meta.heroCaption}
                poster={meta.heroPoster}
                flush
              />
            ) : (
              <>
                {publicFileExists(meta.hero) ? (
                  heroIsVideo ? (
                    <video autoPlay muted loop playsInline className="w-full h-auto">
                      {heroHasMov && (
                        <source src={heroMov} type="video/quicktime" />
                      )}
                      <source src={meta.hero} type={heroVideoType} />
                    </video>
                  ) : heroHasDark ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={meta.hero}
                        alt={meta.title}
                        className="fig-light w-full h-auto"
                        decoding="async"
                        fetchPriority="high"
                      />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={heroDark}
                        alt={meta.title}
                        className="fig-dark w-full h-auto"
                        decoding="async"
                      />
                    </>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={meta.hero}
                      alt={meta.title}
                      className="w-full h-auto"
                      decoding="async"
                      fetchPriority="high"
                    />
                  )
                ) : (
                  <div className="w-full aspect-video bg-surface" />
                )}
                {meta.heroCaption && (
                  <figcaption className="font-inter text-[16px] leading-snug font-light text-muted mt-3 block">
                    {meta.heroCaption}
                  </figcaption>
                )}
              </>
            )}
          </div>
        </div>

        <Section className="md:pt-[80px]!">
          {/* ── Left rail: nav in cols 1–2, sticky (no overlap with content at col 3) ── */}
          <aside className="hidden md:block md:col-start-1 md:col-span-2">
            <div className="sticky top-[220px]">
              <CaseStudyNav sections={sections} />
            </div>
          </aside>

          {/* ── Content: cols 3–12 ──────────────────────── */}
          <div className="col-span-full md:col-start-3 md:col-span-10">
            {/* Header */}
            <header className="md:grid md:grid-cols-10 md:gap-x-[20px]">
              <Heading level={1} className="text-fg md:col-span-full">
                {meta.title}
              </Heading>

              {meta.subtitle && (
                <Body size="lg" className="text-muted mt-6 md:col-span-6">
                  {meta.subtitle}
                  {meta.liveUrl && (
                    <>
                      {" "}
                      <a
                        href={meta.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link text-fg inline-flex items-center gap-1"
                      >
                        {meta.liveUrl.replace(/^https?:\/\//, "")}
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    </>
                  )}
                </Body>
              )}

              {metaRows.length > 0 && (
                <dl className="mt-12 md:mt-16 flex flex-col gap-8 md:gap-10 md:col-span-6">
                  {metaRows.map((row) => (
                    <div key={row.label}>
                      <dt className="text-caption text-fg mb-2">{row.label}</dt>
                      <dd className="flex flex-col gap-1 text-body text-muted">
                        {row.lines.map((line, i) => (
                          <span key={i}>{line}</span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </header>

            {/* Body — prose in a 6-col column (cols 3–8), figures full width.
                Space-above model: elements carry only top margins so gaps stay
                consistent (the first paragraph's mt-6 is offset here). */}
            <article className="mt-6 md:mt-[40px] md:grid md:grid-cols-10 md:gap-x-[20px]">
              <MDXRemote source={content} components={mdxComponents} />
            </article>

          </div>
        </Section>

        {/* Next case study — full-bleed divider, 8-col title, links onward */}
        {next && (
          <div className="mt-[240px]">
            <div className="border-t border-border" />
            <div className="grid grid-cols-1 px-4 pt-16 pb-24 md:grid-cols-12 md:gap-[20px] md:px-[40px] md:pt-24 md:pb-32">
              <Link
                href={`/work/${next.slug}`}
                className="group block col-span-full md:col-start-3 md:col-span-10"
              >
                <p className="text-caption capitalize text-subtle mb-4">
                  Next case study
                </p>
                <Heading
                  level={1}
                  className="text-fg"
                >
                  <span className="link-draw">{next.name}</span>
                </Heading>
              </Link>
            </div>
          </div>
        )}
      </main>

      <ThemePicker />
    </>
  );
}
