import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getSections } from "@/lib/work";
import {
  getWritingSlugs,
  getWritingEntry,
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
  const firstCaseStudy = WORK_TILES[0];

  return (
    <>
      {/* Fixed gradient scrim so content dissolves under the header on scroll */}
      <TopScrim />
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
                <p className="text-caption uppercase tracking-[0.08em] text-subtle mb-4">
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

        {/* Next: send readers into the work — the first case study */}
        {firstCaseStudy && (
          <div className="mt-[240px]">
            <div className="border-t border-border" />
            <div className="grid grid-cols-1 px-4 pt-16 pb-24 md:grid-cols-12 md:gap-[20px] md:px-[40px] md:pt-24 md:pb-32">
              <Link
                href={`/work/${firstCaseStudy.slug}`}
                className="group block col-span-full md:col-start-3 md:col-span-10"
              >
                <Heading
                  level={1}
                  className="text-fg transition-opacity opacity-80 group-hover:opacity-100"
                >
                  {firstCaseStudy.name} →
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
