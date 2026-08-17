import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getSections } from "@/lib/work";
import {
  getWritingSlugs,
  getWritingEntry,
  getAllWriting,
  formatWritingDate,
} from "@/lib/writing";
import { WORK_TILES } from "@/lib/workTiles";
import { writingMdxComponents } from "@/components/work/mdxComponents";
import { CaseStudyNav } from "@/components/work/CaseStudyNav";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/typography/Heading";
import { Body } from "@/components/typography/Body";
import { ThemePicker } from "@/components/controls/ThemePicker";
import { TopScrim } from "@/components/layout/TopScrim";
import { ArticleBar } from "@/components/layout/ArticleBar";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getWritingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getWritingEntry(slug);
  if (!entry) return {};
  return {
    title: `${entry.meta.title} — Darshini Shah`,
    description: entry.meta.excerpt,
  };
}

export default async function WritingPage({ params }: Props) {
  const { slug } = await params;
  const entry = getWritingEntry(slug);
  if (!entry) notFound();

  const { meta, content } = entry;
  // Rail labels come straight from getSections — a heading may carry a short
  // TOC label after a pipe (`## Full Title | Short`); the anchor id still
  // tracks the full title, matching the rendered heading.
  const sections = getSections(content);
  // Footer: the next article (cycling through the writing list, newest first),
  // stacked above the case study this piece draws on.
  const articles = getAllWriting();
  const here = articles.findIndex((a) => a.slug === slug);
  const nextArticle =
    articles.length > 1 ? articles[(here + 1) % articles.length] : null;
  const relatedCaseStudy =
    WORK_TILES.find((t) => t.slug === meta.related) ?? WORK_TILES[0];

  return (
    <>
      {/* Fixed gradient scrim so content dissolves under the header on scroll */}
      <TopScrim />
      {/* Phone: back-link always pinned, sections behind the hamburger */}
      <ArticleBar backHref="/#writing" backLabel="Writing" sections={sections} />
      {/* Writing back-link — pinned at the top, col 3 (like the case study Work link) */}
      <div className="hidden md:grid fixed top-6 left-0 right-0 z-70 px-[40px] grid-cols-12 gap-[20px] pointer-events-none">
        <Link
          href="/#writing"
          className="col-start-3 col-span-4 w-fit pointer-events-auto text-caption text-muted hover:text-fg transition-colors inline-flex items-center gap-1"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M7.5 2.5L4 6l3.5 3.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Writing
        </Link>
      </div>

      <main data-slug={slug}>
        <Section>
          {/* Left rail: section nav, sticky */}
          <aside className="hidden md:block md:col-start-1 md:col-span-2">
            <div className="sticky top-[220px]">
              <CaseStudyNav sections={sections} />
            </div>
          </aside>

          {/* Content: cols 3–12 */}
          <div className="col-span-full md:col-start-3 md:col-span-10">
            <header>
              {meta.date && (
                <p className="text-caption capitalize text-subtle mb-4">
                  {formatWritingDate(meta.date)}
                </p>
              )}
              <Heading level={1} className="text-fg">
                {meta.title}
              </Heading>
              {meta.excerpt && (
                <Body size="lg" className="text-fg mt-6 max-w-[720px]">
                  {meta.excerpt}
                </Body>
              )}
            </header>

            {/* Body — 6-col prose, same treatment as the case study */}
            <article className="mt-6 md:mt-[40px] md:grid md:grid-cols-10 md:gap-x-[20px]">
              <MDXRemote source={content} components={writingMdxComponents} />
            </article>
          </div>
        </Section>

        {/* Next: the following article beside the case study this piece draws
            on (set per-article via `related` in frontmatter). Cols 3–6 and
            8–11, leaving col 7 as a gap and col 12 open at the end. */}
        <div className="mt-[240px]">
          <div className="border-t border-border" />
          <div className="grid grid-cols-1 gap-12 px-4 pt-16 pb-24 md:grid-cols-12 md:gap-x-[20px] md:gap-y-0 md:px-[40px] md:pt-24 md:pb-32">
            {nextArticle && (
              <Link
                href={`/writing/${nextArticle.slug}`}
                className="group block col-span-full md:col-start-3 md:col-span-4"
              >
                <p className="text-caption capitalize text-subtle mb-4">
                  Next article
                </p>
                <Heading
                  level={2}
                  className="text-fg"
                >
                  <span className="link-draw">{nextArticle.title}</span>
                </Heading>
              </Link>
            )}
            {relatedCaseStudy && (
              <Link
                href={`/work/${relatedCaseStudy.slug}`}
                className="group block col-span-full md:col-start-8 md:col-span-4"
              >
                <p className="text-caption capitalize text-subtle mb-4">
                  Related case study
                </p>
                <Heading
                  level={2}
                  className="text-fg"
                >
                  <span className="link-draw">{relatedCaseStudy.name}</span>
                </Heading>
              </Link>
            )}
          </div>
        </div>
      </main>

      <ThemePicker />
    </>
  );
}
