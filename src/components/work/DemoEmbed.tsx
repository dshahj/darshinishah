"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { Heading } from "@/components/typography/Heading";

/* An embedded live demo whose theme is driven from OUTSIDE the iframe: a pill
   next to the heading posts an `ink-theme` message the embedded app listens for
   (its own in-app toggle is hidden while embedded). The iframe is desktop-only;
   the poster sits behind it while it loads and, below the tablet width, replaces
   it entirely (mobile never loads the embed, so the toggle hides there too). */
export function DemoEmbed({
  src,
  title = "Interactive demo",
  caption,
  heading,
  poster,
  flush = false,
}: {
  src?: string;
  title?: string;
  caption?: ReactNode;
  heading?: string;
  poster?: string;
  flush?: boolean;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  // The embedded demo boots in dark mode, so the external control matches.
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  if (!src) return null;

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    iframeRef.current?.contentWindow?.postMessage(
      { type: "ink-theme", theme: next },
      "*",
    );
  };

  const isDark = theme === "dark";

  return (
    <figure className={`${flush ? "" : "mt-12"} md:col-span-full`}>
      <div className="mb-6 flex items-center gap-4">
        {heading && (
          <Heading level={3} className="text-fg">
            {heading}
          </Heading>
        )}
        <button
          type="button"
          onClick={toggle}
          aria-pressed={isDark}
          aria-label="Toggle demo theme"
          className="hidden shrink-0 items-center gap-3 rounded-full bg-surface px-4 py-3 leading-none transition-colors hover:bg-fg-10 md:inline-flex"
        >
          <span
            className={`relative h-[18px] w-8 rounded-full transition-colors ${
              isDark ? "bg-fg" : "bg-fg-20"
            }`}
          >
            <span
              className={`absolute top-[2px] h-[14px] w-[14px] rounded-full transition-all ${
                isDark ? "left-4 bg-bg" : "left-[2px] bg-fg"
              }`}
            />
          </span>
          <span className="text-body leading-none text-muted">
            {isDark ? "Dark" : "Light"}
          </span>
        </button>
      </div>
      <div className="relative w-full overflow-hidden border border-border bg-surface">
        {/* Poster: static image behind the iframe (visible while it loads) and,
            below the tablet width, the only thing shown (mobile skips the embed). */}
        {poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            alt=""
            aria-hidden="true"
            className="block h-auto w-full md:absolute md:inset-0 md:h-full md:w-full md:object-cover"
          />
        )}
        <iframe
          ref={iframeRef}
          src={src}
          title={title}
          loading="lazy"
          className="relative hidden w-full border-0 md:block"
          style={{ height: "720px" }}
        />
      </div>
      {caption && (
        <figcaption className="font-inter text-[16px] leading-snug font-light text-muted mt-3 block">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
