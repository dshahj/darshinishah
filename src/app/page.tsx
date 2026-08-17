import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { Section } from "@/components/layout/Section";
import { Footer } from "@/components/layout/Footer";
import { ThemePicker } from "@/components/controls/ThemePicker";
import { AudienceSelector } from "@/components/controls/AudienceSelector";
import { WorkGrid } from "@/components/work/WorkGrid";
import { publicFileExists } from "@/lib/work";
import { getAllWriting, formatWritingDate } from "@/lib/writing";
import { Body } from "@/components/typography/Body";
import { Caption } from "@/components/typography/Caption";
import { Heading } from "@/components/typography/Heading";

/* External link used inside the About blurb — new tab, subtle underline. */
function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
    </a>
  );
}

/* Section eyebrow — mirrors the nav/TOC label for each home section. */
function SectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Caption
      as="p"
      className={`col-span-full md:col-start-5 md:col-span-8 capitalize text-muted mb-2 ${className}`}
    >
      {children}
    </Caption>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      {/* overflow-x-clip contains the full-bleed work images without a
          horizontal scrollbar; scoped to home so it can't break the case
          study's sticky nav. */}
      <main className="overflow-x-clip">

        {/* ── Intro ───────────────────────────────────── */}
        <Section id="intro" className="min-h-screen">
          <div className="col-span-full md:col-start-5 md:col-span-7 mt-16 md:mt-0">
            <AudienceSelector />
          </div>
        </Section>

        {/* ── Work ────────────────────────────────────── */}
        <Section id="work">
          <SectionLabel>Work</SectionLabel>
          <div className="col-span-full md:col-start-5 md:col-span-8 border-t border-border mb-6" />
          <Body className="col-span-full md:col-start-5 md:col-span-6 text-fg mb-6">
            Selected work on design systems and AI.
          </Body>
          <WorkGrid />
        </Section>

        {/* ── Writing ─────────────────────────────────── */}
        <Section id="writing">
          <SectionLabel>Writing</SectionLabel>
          <div className="col-span-full md:col-start-5 md:col-span-8 border-t border-border mb-6" />
          <div className="col-span-full md:col-start-5 md:col-span-8">
            <Body className="text-muted mb-16">
              Occasional writing on design systems and AI.
            </Body>

            {/* Cards come straight from the .mdx frontmatter, so titles and
                excerpts can't drift out of sync with the essays themselves. */}
            <div className="flex flex-col gap-16">
              {getAllWriting().map((a) => (
                <Link
                  key={a.slug}
                  href={`/writing/${a.slug}`}
                  className="group block md:grid md:grid-cols-8 md:gap-x-[20px]"
                >
                  <Caption as="p" className="capitalize text-subtle mb-3 md:col-span-8">
                    {formatWritingDate(a.date)}
                  </Caption>
                  <Heading level={2} className="mb-3 md:col-span-8">
                    <span className="link-draw">{a.title}</span>
                  </Heading>
                  {a.excerpt && (
                    <Body className="text-muted md:col-span-4">{a.excerpt}</Body>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </Section>

        {/* ── Values ──────────────────────────────────── */}
        <Section id="values">
          <SectionLabel>Values</SectionLabel>
          <div className="col-span-full md:col-start-5 md:col-span-8 border-t border-border mb-3" />
          <div className="col-span-full md:col-start-5 md:col-span-6">
            {["Coherent", "Useful", "Considered", "Beautiful"].map((word) => (
              <Heading key={word} level={1} className="text-fg">
                {word}
              </Heading>
            ))}
          </div>
          {/* Sits below the four values, in the last 4 cols (9–12). */}
          <div className="col-span-full md:col-start-9 md:col-span-4 mt-8 md:mt-12">
            <Body className="text-muted">
              These are my core values, in that order, because each one makes the
              next possible. I came to them through architecture, and it&apos;s why
              I work on systems. In the buildings I love, the structure isn&apos;t
              hidden behind the beauty. The structure is the beauty. I build
              product the same way. Find the one logic that runs through
              everything, make it earn its place in what people ship, and sweat
              the details nobody will ever see. A system done right makes everyone
              who builds on it better, people and machines alike.
            </Body>
          </div>
        </Section>

        {/* ── Background ──────────────────────────────── */}
        <Section id="background">
          <SectionLabel>Background</SectionLabel>
          <div className="col-span-full md:col-start-5 md:col-span-8 border-t border-border mb-3" />
          {/* Blurb: cols 5–10 */}
          <Body className="col-span-full md:col-start-5 md:col-span-4 text-muted mb-12 md:mb-24">
            I&apos;m an architect by training. I started in spatial brand environments, moved into product, and spent the last ten years on design systems at Workday and Carta. Every chapter has been the same job at a different scale: designing the structure that everything else stands on.
          </Body>
          {/* Positions: cols 5–12, so the role headings have 8 cols to run in */}
          <div className="col-span-full md:col-start-5 md:col-span-8 flex flex-col gap-16 md:gap-24">
            <div>
              <Body size="lg" className="text-fg mb-1">
                <a href="https://carta.com" target="_blank" rel="noopener noreferrer" className="link">Carta</a>
              </Body>
              <Heading level={1} className="mb-1">Staff Product Designer</Heading>
              <Caption as="p" className="text-muted mb-2">May 2024–Present</Caption>
              {/* Nested 8-col grid matches the parent's columns (same 20px
                  gutter across an 8-col span), so col-span-4 keeps the
                  description on cols 5–8 while the role runs to 12. */}
              <div className="md:grid md:grid-cols-8 md:gap-x-[20px]">
                <Body className="text-muted md:col-span-4">
                  Rebuilt Ink as shared infrastructure for AI-generated interfaces. Built the skills, MCP patterns, and surface taxonomy that govern AI output at Carta.
                </Body>
              </div>
            </div>
            <div>
              <Body size="lg" className="text-fg mb-1">
                <a href="https://workday.com" target="_blank" rel="noopener noreferrer" className="link">Workday</a>
              </Body>
              <Heading level={1} className="mb-1">Product Designer → Staff</Heading>
              <Caption as="p" className="text-muted mb-2">Aug 2016–May 2024</Caption>
              <div className="md:grid md:grid-cols-8 md:gap-x-[20px]">
                <Body className="text-muted md:col-span-4">
                  Co-founded Canvas, Workday&apos;s design system, and grew with it from Product Designer to Staff. Led token architecture, accessibility modernization across 15 product teams, and codified the acquisitions design playbook.
                </Body>
              </div>
            </div>
            <div>
              <Body size="lg" className="text-fg mb-1">
                <a href="https://garciatamjidi.com" target="_blank" rel="noopener noreferrer" className="link">Garcia Tamjidi Architecture Design</a>
              </Body>
              <Heading level={1} className="mb-1">Brand Environment Designer</Heading>
              <Caption as="p" className="text-muted mb-2">Oct 2014–Jul 2016</Caption>
              <div className="md:grid md:grid-cols-8 md:gap-x-[20px]">
                <Body className="text-muted md:col-span-4">
                  Designed immersive brand environments for clients including Kendo LVMH, Index Ventures, and Sean Parker&apos;s Institute for Cancer Immunotherapy. Work recognized in Wallpaper, Dezeen, and Minimalissimo.
                </Body>
              </div>
            </div>
          </div>
        </Section>

        {/* ── References ──────────────────────────────── */}
        <Section id="references">
          <SectionLabel>References</SectionLabel>
          <div className="col-span-full md:col-start-5 md:col-span-8 border-t border-border mb-6" />
          {/* Two 4-col tracks at 5–8 and 9–12. Each quote is a flex column with
              the attribution pushed down by mt-auto, so the two in a row share a
              baseline no matter how the quotes wrap. */}
          <div className="col-span-full md:col-start-5 md:col-span-8 grid grid-cols-1 gap-12 md:grid-cols-8 md:gap-x-[20px] md:gap-y-24">
            <blockquote className="md:col-span-4 flex flex-col">
              <Body className="text-fg mb-2">
                Darshini operates at a strategic level few designers reach. She repositioned Ink for AI-generated interfaces before most teams knew that problem existed. I trust her with the most ambiguous problems on the team.
              </Body>
              <Caption as="p" className="text-muted mt-auto">
                — <a href="https://www.linkedin.com/in/evan-mccormack-72729720/" target="_blank" rel="noopener noreferrer" className="link">Evan McCormack</a>, Director of Design, Carta
              </Caption>
            </blockquote>
            <blockquote className="md:col-span-4 flex flex-col">
              <Body className="text-fg mb-2">
                Darshini wrote most of our dark mode implementation herself, and it held up in review. She&apos;s one of the few designers I&apos;ve worked with who genuinely understands how engineering works.
              </Body>
              <Caption as="p" className="text-muted mt-auto">
                — <a href="https://www.linkedin.com/in/naveednadjmabadi/" target="_blank" rel="noopener noreferrer" className="link">Naveed Nadjmabadi</a>, Engineering Manager, Carta
              </Caption>
            </blockquote>
            <blockquote className="md:col-span-4 flex flex-col">
              <Body className="text-fg mb-2">
                Darshini has a rare blend of systems thinking and craft. Working alongside her raised the bar for our whole team.
              </Body>
              <Caption as="p" className="text-muted mt-auto">
                — <a href="https://www.linkedin.com/in/experiencist/" target="_blank" rel="noopener noreferrer" className="link">Anthony Nguyen</a>, Principal Designer, Carta
              </Caption>
            </blockquote>
            <blockquote className="md:col-span-4 flex flex-col">
              <Body className="text-fg mb-2">
                Darshini has shown great passion and drive in taking ownership of the design system. I trust her to make day-to-day decisions and drive the project forward.
              </Body>
              <Caption as="p" className="text-muted mt-auto">
                — <a href="https://www.linkedin.com/in/amit-u-sharma/" target="_blank" rel="noopener noreferrer" className="link">Amit Sharma</a>, Director of UX, Workday
              </Caption>
            </blockquote>
            <blockquote className="md:col-span-4 flex flex-col">
              <Body className="text-fg mb-2">
                Darshini is a designer who prioritizes design quality. She ensures we understand the reasoning behind design decisions, and has identified bugs that were overlooked by our QA team.
              </Body>
              <Caption as="p" className="text-muted mt-auto">
                — <a href="https://www.linkedin.com/in/chris-p-32177384/" target="_blank" rel="noopener noreferrer" className="link">Chris Purssell</a>, Software Developer, Workday
              </Caption>
            </blockquote>
            <blockquote className="md:col-span-4 flex flex-col">
              <Body className="text-fg mb-2">
                Her demos and prototypes are effective in building consensus among stakeholders. She has her own opinions and is keen to defend them, but never becomes defensive or stubborn when the tide is against her.
              </Body>
              <Caption as="p" className="text-muted mt-auto">
                — <a href="https://www.linkedin.com/in/erika-godinez/" target="_blank" rel="noopener noreferrer" className="link">Erika Godinez</a>, Product Manager, Workday
              </Caption>
            </blockquote>
          </div>
        </Section>

        {/* ── About ───────────────────────────────────── */}
        <Section id="about">
          <SectionLabel>About</SectionLabel>
          <div className="col-span-full md:col-start-5 md:col-span-8 border-t border-border mb-6" />
          {/* Staggered: opening paragraph right (9–12), the rest left (5–8),
              portrait below it. Each block sets its own row, since none span
              the full width and grid would otherwise pull them up alongside
              each other. */}
          <div className="col-span-full md:col-start-9 md:col-span-4">
            <Body className="text-fg">
              For over a decade, I&apos;ve worked from one conviction: the system underneath a product matters more than any single surface. That has taken different forms over the years, from physical brand environments to enterprise design systems. Most recently, it&apos;s systems that machines can build with. I currently lead <Ext href="https://ink.carta.com/">Ink</Ext>, <Ext href="https://carta.com/">Carta</Ext>&apos;s design system, through its evolution into an AI-native system.
            </Body>
          </div>
          <div className="col-span-full md:col-start-5 md:col-span-4 md:row-start-4 mt-12 md:mt-16 flex flex-col gap-4 md:gap-6">
            <Body className="text-fg">
              Before Carta, I spent eight years at <Ext href="https://www.workday.com/">Workday</Ext>, where I co-founded what became <Ext href="https://canvas.workday.com/">Canvas</Ext>, the design system the company still runs on. I grew with it from Product Designer to Staff. I started my career at <Ext href="https://garciatamjidi.com/">Garcia Tamjidi Architecture Design</Ext>, creating brand environments for clients including Kendo, Index Ventures, and Elastic. That work was featured in <Ext href="https://www.wallpaper.com/architecture/garcia-tamjidi-crafts-kendo-san-francisco-office">Wallpaper</Ext>, <Ext href="https://www.dezeen.com/2017/03/08/garcia-tamjidi-architecture-design-minimal-office-interior-san-francisco-cosmetics-company-kendo/">Dezeen</Ext>, and <Ext href="https://minimalissimo.com/articles/index-ventures">Minimalissimo</Ext>. I hold a Masters in Architecture from Parsons. That training still runs through everything I make. I design the system first and trust the surfaces to follow.
            </Body>
            <Body className="text-fg">
              I live in San Francisco with my husband and son. On the side I run Kaarhaus, a small studio practice working with Indian village artisans on geometric embroidery.
            </Body>
          </div>
          {/* Shares row 5 with the portrait. The photo sets the row height, so
              justify-between puts View Resume on the photo's top edge and the
              contact links on its bottom edge. */}
          <div className="col-span-full md:col-start-5 md:col-span-4 md:row-start-5 mt-8 flex flex-col justify-between">
            <a
              href="/ds-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-h3 text-fg link-draw inline-flex items-center gap-1 w-fit"
            >
              View Resume
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            {/* Nested 4-col grid matches the page columns across this 4-col
                span: email on 5–6, LinkedIn on 7–8. */}
            <div className="mt-8 md:mt-0 md:grid md:grid-cols-4 md:gap-x-[20px]">
              <a
                href="mailto:hello@darshinishah.com"
                className="text-body text-fg link-draw w-fit md:col-span-2"
              >
                hello@darshinishah.com
              </a>
              <a
                href="https://www.linkedin.com/in/sdarshini/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-body text-fg link-draw w-fit mt-2 md:mt-0 md:col-start-3 md:col-span-2"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div className="col-span-full md:col-start-9 md:col-span-4 md:row-start-5 mt-12 md:mt-8">
            {publicFileExists("/about/portrait.jpg") ? (
              // Full portrait shown as-is (natural aspect, no crop).
              // Drop the source at public/about/portrait.jpg.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/about/portrait.jpg"
                alt="Darshini Shah"
                className="w-full h-auto bg-surface border border-border brightness-[1.06]"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="w-full aspect-2/3 bg-surface" />
            )}
          </div>
        </Section>

        {/* ── Contact ─────────────────────────────────── */}
        <Section id="contact">
          {/* Email and LinkedIn now live in the About block, bottom-aligned
              against the portrait. What remains here is the credits. */}
          <div className="col-span-full md:col-start-9 md:col-end-13 flex flex-col gap-1 text-left">
            <p className="text-xs text-muted">Design by Darshini Shah</p>
            <p className="text-xs text-muted">Code by Darshini Shah, co-authored with Claude Code</p>
            <p className="text-xs text-muted">Typeset in Eiko by Pangram Pangram</p>
            <p className="text-xs text-muted mt-4">© 2026</p>
          </div>
        </Section>

      </main>

      <ThemePicker />
    </>
  );
}
