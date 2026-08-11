import type { Metadata } from "next";
import Link from "next/link";
import { getAllWriting, formatWritingDate } from "@/lib/writing";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/typography/Heading";
import { Body } from "@/components/typography/Body";
import { Caption } from "@/components/typography/Caption";
import { ThemePicker } from "@/components/controls/ThemePicker";

export const metadata: Metadata = {
  title: "Writing — Darshini Shah",
  description: "Essays on design systems.",
};

export default function WritingIndex() {
  const articles = getAllWriting();

  return (
    <>
      <main>
        <Section>
          <div className="col-span-full md:col-start-3 md:col-span-10">
            <Link
              href="/#writing"
              className="text-caption text-muted hover:text-fg transition-colors inline-flex items-center gap-1"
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
              Home
            </Link>

            <Heading level={1} className="text-fg mt-6">
              Writing
            </Heading>

            {articles.length > 0 ? (
              <div className="mt-16 flex flex-col gap-16 max-w-[720px]">
                {articles.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/writing/${a.slug}`}
                    className="group block transition-opacity opacity-80 hover:opacity-100"
                  >
                    <Heading level={2} className="mb-1 text-fg">
                      {a.title}
                    </Heading>
                    <Caption as="p" className="text-muted mb-3">
                      {formatWritingDate(a.date)}
                    </Caption>
                    {a.excerpt && <Body className="text-muted">{a.excerpt}</Body>}
                  </Link>
                ))}
              </div>
            ) : (
              <Body className="text-muted mt-16">Nothing published yet.</Body>
            )}
          </div>
        </Section>
      </main>

      <ThemePicker />
    </>
  );
}
