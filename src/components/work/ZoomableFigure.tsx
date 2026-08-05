"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  TransformWrapper,
  TransformComponent,
  type ReactZoomPanPinchContentRef,
} from "react-zoom-pan-pinch";

/* An interactive Figure: renders like <Figure> (image + caption) but the image
   sits in a fixed-height stage with click-to-activate pan/zoom.
     · Inactive: static, object-contain, a "Click to explore" hint, and NO
       wheel/touch capture — the page scrolls normally.
     · Active (on click): wheel zoom (1x–4x), drag to pan, pinch on touch, plus
       subtle zoom controls. Click outside or press Escape to reset + exit. */
export function ZoomableFigure({
  src,
  alt = "",
  caption,
  label,
}: {
  src?: string;
  alt?: string;
  caption?: ReactNode;
  label?: string;
}) {
  const [active, setActive] = useState(false);
  const [broken, setBroken] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const api = useRef<ReactZoomPanPinchContentRef>(null);

  // Strip a leading "0.1 — " figure number from the caption (matches Figure).
  const displayCaption =
    typeof caption === "string"
      ? caption.replace(/^\s*\d+(?:\.\d+)?\s*—\s*/, "")
      : caption;

  useEffect(() => {
    if (!active) return;
    const exit = () => {
      api.current?.resetTransform();
      setActive(false);
    };
    const onDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) exit();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") exit();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <figure className="mt-12 md:col-span-full">
      <div
        ref={containerRef}
        onClick={() => !active && !broken && src && setActive(true)}
        className={`relative w-full h-[40vh] md:h-[60vh] overflow-hidden ${
          broken || !src ? "" : active ? "cursor-grab" : "cursor-zoom-in"
        }`}
        style={{ touchAction: active ? "none" : "auto" }}
      >
        {broken || !src ? (
          <div className="flex h-full w-full items-center justify-center bg-surface">
            <span className="text-caption text-subtle">
              {label ? `Image ${label}` : "Image"}
            </span>
          </div>
        ) : (
          <>
            <TransformWrapper
              ref={api}
              initialScale={1}
              minScale={1}
              maxScale={4}
              centerOnInit
              wheel={{ disabled: !active }}
              panning={{ disabled: !active }}
              pinch={{ disabled: !active }}
              doubleClick={{ disabled: true }}
            >
              <TransformComponent
                wrapperStyle={{ width: "100%", height: "100%" }}
                contentStyle={{ width: "100%", height: "100%" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt || (typeof caption === "string" ? caption : "")}
                  onError={() => setBroken(true)}
                  draggable={false}
                  className="h-full w-full select-none object-contain"
                />
              </TransformComponent>
            </TransformWrapper>

            {/* Hint — only before activation */}
            {!active && (
              <span
                className="pointer-events-none absolute bottom-3 right-3 text-caption text-muted px-2 py-1"
                style={{ backgroundColor: "rgb(var(--_bg) / 0.7)" }}
              >
                Click to explore
              </span>
            )}

            {/* Controls — only while active */}
            {active && (
              <div className="absolute bottom-3 right-3 flex items-center gap-3 text-caption text-fg-50">
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={(e) => {
                    e.stopPropagation();
                    api.current?.zoomOut();
                  }}
                  className="cursor-pointer leading-none transition-colors hover:text-fg"
                >
                  −
                </button>
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={(e) => {
                    e.stopPropagation();
                    api.current?.zoomIn();
                  }}
                  className="cursor-pointer leading-none transition-colors hover:text-fg"
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label="Reset"
                  onClick={(e) => {
                    e.stopPropagation();
                    api.current?.resetTransform();
                  }}
                  className="cursor-pointer leading-none transition-colors hover:text-fg"
                >
                  Reset
                </button>
              </div>
            )}
          </>
        )}
      </div>
      {displayCaption && (
        <figcaption className="font-inter text-[16px] leading-snug font-light text-muted mt-3 block">
          {displayCaption}
        </figcaption>
      )}
    </figure>
  );
}
