"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";

type GalleryImage = {
  src: string;
  width: number;
  height: number;
  caption: string;
};

type Props = {
  title: string;
  banner: GalleryImage;
  screenshots: GalleryImage[];
};

// Must be widths Next's image optimizer accepts (its default deviceSizes).
const LIGHTBOX_WIDTHS = [828, 1200, 1920, 3840];

function toSlide({ src, width, height, caption }: GalleryImage) {
  const srcSet = LIGHTBOX_WIDTHS.map((w) => {
    const actualWidth = Math.min(w, width);
    return {
      src: `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`,
      width: actualWidth,
      height: Math.round((actualWidth * height) / width),
    };
  });
  const largest = srcSet[srcSet.length - 1];
  return { ...largest, srcSet, alt: caption, title: caption };
}

// "!" is needed because public/assets/css/style.css loads later and resets button
// backgrounds to transparent.
const arrowClass =
  "absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-content-center rounded-full !bg-black text-white shadow-lg transition hover:!bg-gray-700 disabled:pointer-events-none disabled:opacity-0";

export default function ProjectGallery({ title, banner, screenshots }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [atEnd, setAtEnd] = useState(screenshots.length <= 1);
  // Phone screenshots are shown several at a time instead of one per slide.
  const isPortrait =
    screenshots.length > 0 && screenshots[0].height > screenshots[0].width;
  // Index into [banner, ...screenshots]; -1 means closed.
  const [openIndex, setOpenIndex] = useState(-1);

  const goTo = (index: number) => {
    const track = trackRef.current;
    track?.scrollTo({
      left: (index * track.scrollWidth) / screenshots.length,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const slideWidth = track.scrollWidth / screenshots.length;
    setCurrent(Math.round(track.scrollLeft / slideWidth));
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2);
  };

  // Runs on load and on resize, so the next arrow hides when everything fits.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(handleScroll);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenIndex(0)}
        aria-label={`Open ${title} banner full screen`}
        className="mt-8 block w-full cursor-zoom-in overflow-hidden rounded-lg"
      >
        <Image
          src={banner.src}
          alt={`${title} preview`}
          width={banner.width}
          height={banner.height}
          sizes="(min-width: 1024px) 60vw, 100vw"
          loading="eager"
          className="h-auto w-full"
        />
      </button>

      {screenshots.length > 0 && (
        <section className="mt-8" aria-label={`${title} screenshots`}>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-medium text-dark">Screenshots</h2>
            <span className="text-sm text-muted">
              {isPortrait
                ? `${screenshots.length} screens`
                : `${current + 1} / ${screenshots.length}`}
            </span>
          </div>

          <div className="relative mt-4">
            <div
              ref={trackRef}
              onScroll={handleScroll}
              className="flex snap-x snap-mandatory overflow-x-auto rounded-lg bg-light [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {screenshots.map((shot, i) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setOpenIndex(i + 1)}
                  aria-label={`Open ${shot.caption} full screen`}
                  className={`shrink-0 cursor-zoom-in ${
                    isPortrait
                      ? "w-1/2 snap-start px-2 py-4 sm:w-1/3"
                      : "w-full snap-center"
                  }`}
                >
                  <span
                    className="relative block w-full"
                    style={{
                      aspectRatio: isPortrait
                        ? `${shot.width} / ${shot.height}`
                        : "2880 / 1570",
                    }}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      fill
                      sizes={
                        isPortrait
                          ? "(min-width: 1024px) 20vw, 50vw"
                          : "(min-width: 1024px) 60vw, 100vw"
                      }
                      className={`object-contain ${
                        isPortrait ? "rounded-lg" : ""
                      }`}
                    />
                  </span>
                  {isPortrait && (
                    <span className="mt-3 block text-center text-sm text-muted">
                      {shot.caption}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <span className="pointer-events-none absolute right-3 top-3 grid h-8 w-8 place-content-center rounded-lg bg-black text-white opacity-70">
              <Maximize2 size={16} />
            </span>
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              aria-label="Previous screenshot"
              className={`${arrowClass} left-3`}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              disabled={atEnd}
              aria-label="Next screenshot"
              className={`${arrowClass} right-3`}
            >
              <ArrowRight size={20} />
            </button>
          </div>

          {!isPortrait && (
            <>
              <p className="mt-3 text-center text-sm text-muted">
                {screenshots[current]?.caption}
              </p>
              <div className="mt-3 flex justify-center gap-2">
                {screenshots.map((shot, i) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to screenshot ${i + 1}: ${shot.caption}`}
                    aria-current={i === current}
                    className={`h-2 rounded-full transition-all ${
                      i === current ? "w-6 bg-primary" : "w-2 !bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      <Lightbox
        open={openIndex >= 0}
        index={Math.max(openIndex, 0)}
        close={() => setOpenIndex(-1)}
        slides={[banner, ...screenshots].map(toSlide)}
        plugins={[Captions, Counter, Fullscreen, Zoom]}
        zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
        carousel={{ finite: true }}
        counter={{ container: { style: { top: "unset", bottom: 0 } } }}
        controller={{ closeOnBackdropClick: true }}
        // ClientZoom scales <body> to 88%; mounting outside it keeps the
        // viewer truly full screen and pointer coordinates accurate.
        portal={{
          root:
            typeof document === "undefined"
              ? undefined
              : document.documentElement,
        }}
      />
    </>
  );
}
