import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { Section } from "@/components/layout/Section";
import { Footer } from "@/components/layout/Footer";
import { ThemePicker } from "@/components/controls/ThemePicker";
import { AudienceSelector } from "@/components/controls/AudienceSelector";
import { WorkGrid } from "@/components/work/WorkGrid";
import { publicFileExists } from "@/lib/work";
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

/* All-caps section eyebrow — mirrors the nav/TOC label for each home section. */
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
      className={`col-span-full md:col-start-5 md:col-span-8 text-muted uppercase tracking-[0.08em] mb-2 ${className}`}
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

            <Link
              href="/writing/design-systems-for-machines"
              className="group block transition-opacity opacity-80 hover:opacity-100 md:grid md:grid-cols-8 md:gap-x-[20px]"
            >
              <Caption as="p" className="text-subtle uppercase tracking-[0.08em] mb-3 md:col-span-8">
                August 2026
              </Caption>
              <Heading level={2} className="mb-3 md:col-span-8">
                Design systems for machines that design
              </Heading>
              <Body className="text-muted md:col-span-6">
                AI tools now consume the same design system your team does, and
                they don&apos;t interpret ambiguity generously. Six layers of
                what an agentic design system needs, from what we shipped at
                Carta to what doesn&apos;t exist yet.
              </Body>
            </Link>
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
          <div className="col-span-full md:col-start-5 md:col-span-6 mt-8 md:mt-12">
            <Body className="text-muted">
              These are my core values, in that order, because each one makes the
              next possible. I came to them through architecture, and it&apos;s why
              I work on systems. In the buildings I love, the structure isn&apos;t
              hidden behind the beauty. The structure is the beauty. The grid is
              beautiful. I build product the same way. Find the one logic that runs
              through everything, make it earn its place in what people ship, and
              sweat the details nobody will ever see. Do that, and the beauty takes
              care of itself. It&apos;s also why I love this work. A system done
              right makes everyone who builds on it better, people and machines
              alike.
            </Body>
          </div>
        </Section>

        {/* ── Background ──────────────────────────────── */}
        <Section id="background">
          <SectionLabel>Background</SectionLabel>
          <div className="col-span-full md:col-start-5 md:col-span-8 border-t border-border mb-3" />
          {/* Blurb: cols 5–10 */}
          <Body className="col-span-full md:col-start-5 md:col-span-6 text-muted mb-12 md:mb-24">
            I&apos;m an architect by training. I started in spatial brand environments, moved into product, and spent the last ten years on design systems at Workday and Carta. Every chapter has been the same job at a different scale: designing the structure that everything else stands on.
          </Body>
          {/* Positions: cols 5–10 */}
          <div className="col-span-full md:col-start-5 md:col-span-6 flex flex-col gap-16 md:gap-24">
            <div>
              <Body size="lg" className="text-fg mb-1">
                <a href="https://carta.com" target="_blank" rel="noopener noreferrer" className="link">Carta</a>
              </Body>
              <Heading level={2} className="mb-1">Staff Designer</Heading>
              <Caption as="p" className="text-muted mb-2">May 2024–Present</Caption>
              <Body className="text-muted">
                Rebuilt Ink as shared infrastructure for AI-generated interfaces. Built the skills, MCP patterns, and surface taxonomy that govern AI output at Carta.
              </Body>
            </div>
            <div>
              <Body size="lg" className="text-fg mb-1">
                <a href="https://workday.com" target="_blank" rel="noopener noreferrer" className="link">Workday</a>
              </Body>
              <Heading level={2} className="mb-1">Product Designer → Staff</Heading>
              <Caption as="p" className="text-muted mb-2">Aug 2016–May 2024</Caption>
              <Body className="text-muted">
                Co-founded Canvas, Workday&apos;s design system, and grew with it from Product Designer to Staff. Led token architecture, accessibility modernization across 15 product teams, and codified the acquisitions design playbook.
              </Body>
            </div>
            <div>
              <Body size="lg" className="text-fg mb-1">
                <a href="https://garciatamjidi.com" target="_blank" rel="noopener noreferrer" className="link">Garcia Tamjidi Architecture Design</a>
              </Body>
              <Heading level={2} className="mb-1">Brand Environment Designer</Heading>
              <Caption as="p" className="text-muted mb-2">Oct 2014–Jul 2016</Caption>
              <Body className="text-muted">
                Designed immersive brand environments for clients including Kendo, Index Ventures, and Elastic. Work recognized in Wallpaper, Dezeen, and Minimalissimo.
              </Body>
            </div>
          </div>
        </Section>

        {/* ── References ──────────────────────────────── */}
        <Section id="references">
          <SectionLabel>References</SectionLabel>
          <div className="col-span-full md:col-start-5 md:col-span-8 border-t border-border mb-6" />
          <div className="col-span-full md:col-start-5 md:col-span-6 flex flex-col gap-12 md:gap-16">
            <blockquote>
              <Body className="text-fg mb-2">
                Darshini operates at a strategic level few designers reach. She repositioned Ink for AI-generated interfaces before most teams knew that problem existed. I trust her with the most ambiguous problems on the team.
              </Body>
              <Caption as="p" className="text-muted">
                — <a href="https://www.linkedin.com/in/evan-mccormack-72729720/" target="_blank" rel="noopener noreferrer" className="link">Evan McCormack</a>, Director of Design, Carta
              </Caption>
            </blockquote>
            <blockquote>
              <Body className="text-fg mb-2">
                Darshini wrote most of our dark mode implementation herself, and it held up in review. She&apos;s one of the few designers I&apos;ve worked with who genuinely understands how engineering works.
              </Body>
              <Caption as="p" className="text-muted">
                — <a href="https://www.linkedin.com/in/naveednadjmabadi/" target="_blank" rel="noopener noreferrer" className="link">Naveed Nadjmabadi</a>, Engineering Manager, Carta
              </Caption>
            </blockquote>
            <blockquote>
              <Body className="text-fg mb-2">
                Darshini has a rare blend of systems thinking and craft. Working alongside her raised the bar for our whole team.
              </Body>
              <Caption as="p" className="text-muted">
                — <a href="https://www.linkedin.com/in/experiencist/" target="_blank" rel="noopener noreferrer" className="link">Anthony Nguyen</a>, Principal Designer, Carta
              </Caption>
            </blockquote>
            <blockquote>
              <Body className="text-fg mb-2">
                Darshini has shown great passion and drive in taking ownership of the design system. I trust her to make day-to-day decisions and drive the project forward. The design system is now at a state where it can be easily consumed and scaled, and the impact is enormous.
              </Body>
              <Caption as="p" className="text-muted">
                — <a href="https://www.linkedin.com/in/amit-u-sharma/" target="_blank" rel="noopener noreferrer" className="link">Amit Sharma</a>, Director of UX, Workday
              </Caption>
            </blockquote>
            <blockquote>
              <Body className="text-fg mb-2">
                Darshini is a designer who prioritizes design quality. She ensures we understand the reasoning behind design decisions, has identified bugs that were overlooked by our QA team, and always joins bug bash sessions to help engineers fix issues.
              </Body>
              <Caption as="p" className="text-muted">
                — <a href="https://www.linkedin.com/in/chris-p-32177384/" target="_blank" rel="noopener noreferrer" className="link">Chris Purssell</a>, Software Developer, Workday
              </Caption>
            </blockquote>
            <blockquote>
              <Body className="text-fg mb-2">
                Her demos and prototypes are effective in building consensus among stakeholders. She has her own opinions and is keen to defend them, but never becomes defensive or stubborn when the tide is against her.
              </Body>
              <Caption as="p" className="text-muted">
                — <a href="https://www.linkedin.com/in/erika-godinez/" target="_blank" rel="noopener noreferrer" className="link">Erika Godinez</a>, Product Manager, Workday
              </Caption>
            </blockquote>
          </div>
        </Section>

        {/* ── About ───────────────────────────────────── */}
        <Section id="about">
          <SectionLabel>About</SectionLabel>
          <div className="col-span-full md:col-start-5 md:col-span-8 border-t border-border mb-6" />
          <div className="col-span-full md:col-start-5 md:col-span-4 mb-8">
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
          <div className="col-span-full md:col-start-5 md:col-span-6 flex flex-col gap-4 md:gap-6">
            <Body className="text-fg">
              For over a decade, I&apos;ve worked from one conviction: the system underneath a product matters more than any single surface. That has taken different forms over the years, from physical brand environments to enterprise design systems. Most recently, it&apos;s systems that machines can build with. I currently lead <Ext href="https://ink.carta.com/">Ink</Ext>, <Ext href="https://carta.com/">Carta</Ext>&apos;s design system, through its evolution into an AI-native system.
            </Body>
            <Body className="text-fg">
              Before Carta, I spent eight years at <Ext href="https://www.workday.com/">Workday</Ext>, where I co-founded what became <Ext href="https://canvas.workday.com/">Canvas</Ext>, the design system the company still runs on. I grew with it from Product Designer to Staff. I started my career at <Ext href="https://garciatamjidi.com/">Garcia Tamjidi Architecture Design</Ext>, creating brand environments for clients including Kendo, Index Ventures, and Elastic. That work was featured in <Ext href="https://www.wallpaper.com/architecture/garcia-tamjidi-crafts-kendo-san-francisco-office">Wallpaper</Ext>, <Ext href="https://www.dezeen.com/2017/03/08/garcia-tamjidi-architecture-design-minimal-office-interior-san-francisco-cosmetics-company-kendo/">Dezeen</Ext>, and <Ext href="https://minimalissimo.com/articles/index-ventures">Minimalissimo</Ext>. I hold a Masters in Architecture from Parsons. That training still runs through everything I make. I design the system first and trust the surfaces to follow.
            </Body>
            <Body className="text-fg">
              I live in San Francisco with my husband and son. On the side I run Kaarhaus, a small studio practice working with Indian village artisans on geometric embroidery.
            </Body>
            <a
              href="/dshah resume 2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-body text-fg opacity-80 hover:opacity-100 transition-opacity mt-8 inline-flex items-center gap-1"
            >
              View Resume
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </Section>

        {/* ── Contact ─────────────────────────────────── */}
        <Section id="contact">
          <a
            href="mailto:hello@darshinishah.com"
            className="col-span-full md:col-start-5 md:col-span-4 text-body text-fg opacity-80 hover:opacity-100 transition-opacity"
          >
            hello@darshinishah.com
          </a>
          <a
            href="https://www.linkedin.com/in/sdarshini/"
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-full md:col-start-9 md:col-span-2 text-body text-fg opacity-80 hover:opacity-100 transition-opacity mt-2 md:mt-0 md:text-right"
          >
            LinkedIn
          </a>
          <div className="col-span-full md:col-start-5 md:col-end-13 flex flex-col gap-1 text-left mt-12 md:mt-24">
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
