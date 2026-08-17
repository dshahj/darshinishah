import Link from "next/link";
import { Heading } from "@/components/typography/Heading";
import { WORK_TILES } from "@/lib/workTiles";
import { publicFileExists } from "@/lib/work";

// Grid banner per project: prefer a dedicated 16:9 tile (image or video), else
// fall back to the case study hero, in any format. Files live under
// public/work/<slug>/.
function tileMedia(slug: string): string | null {
  const candidates = [
    `/work/${slug}/tile.mp4`,
    `/work/${slug}/tile.webm`,
    `/work/${slug}/tile.mov`,
    `/work/${slug}/tile.svg`,
    `/work/${slug}/tile.png`,
    `/work/${slug}/tile.jpg`,
    `/work/${slug}/hero.mp4`,
    `/work/${slug}/hero.webm`,
    `/work/${slug}/hero.mov`,
    `/work/${slug}/hero.svg`,
    `/work/${slug}/hero.png`,
    `/work/${slug}/hero.jpg`,
  ];
  return candidates.find((p) => publicFileExists(p)) ?? null;
}

const isVideo = (p: string) => /\.(mp4|webm|mov|m4v)$/i.test(p);

export function WorkGrid() {
  return (
    <>
      {WORK_TILES.map((tile) => {
        const media =
          tile.tileImage && publicFileExists(tile.tileImage)
            ? tile.tileImage
            : tileMedia(tile.slug);
        // Dark variant ("<name>-dark.<ext>"), swapped by the .fig-* CSS.
        const darkMedia =
          media && !isVideo(media)
            ? media.replace(/(\.[a-zA-Z0-9]+)$/, "-dark$1")
            : null;
        const hasDark = !!darkMedia && publicFileExists(darkMedia);
        return (
          <Link
            key={tile.slug}
            href={`/work/${tile.slug}`}
            className="group relative z-60 bg-bg col-span-full block mb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 md:gap-x-[20px]">
              {/* Media — 8 cols, aligned with the title; shown complete (no crop) */}
              <div className="col-span-full md:col-start-5 md:col-span-8 mb-3">
                {media && isVideo(media) ? (
                  <video
                    src={media}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-auto"
                  />
                ) : media && hasDark ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={media}
                      alt={tile.name}
                      className="fig-light block w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={darkMedia!}
                      alt={tile.name}
                      className="fig-dark block w-full h-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  </>
                ) : media ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={media}
                    alt={tile.name}
                    className="block w-full h-auto"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="w-full aspect-video bg-surface" />
                )}
              </div>
              {/* Text — title spans 8 cols, description 6 cols, both from col 5 */}
              <Heading level={2} className="text-fg col-span-full md:col-start-5 md:col-span-8">
                {/* Inline span so the underline tracks the text, not the column. */}
                <span className="link-draw">{tile.name}</span>
              </Heading>
              <p className="text-body text-muted mt-1 col-span-full md:col-start-5 md:col-span-4">{tile.claim}</p>
            </div>
          </Link>
        );
      })}
    </>
  );
}
