"use client";

import { useRef, useState } from "react";

import { CoverflowCarousel } from "./CoverflowCarousel";
import { GalleryLightbox } from "./GalleryLightbox";
import type { GalleryItem } from "./types";

export function GalleryCarousel({ items }: { items: GalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  /* Lightbox (yet-another-react-lightbox) locks body scroll while open and,
     on some pages, leaves the document scrolled to the top after it closes —
     so clicking the backdrop to dismiss a photo would "jump to top". We snapshot
     the scroll position before opening and restore it once the lightbox has
     fully closed (its `exited` lifecycle, after the scroll-lock is released). */
  const savedScrollY = useRef(0);

  if (!items.length) return null;

  const openLightbox = () => {
    savedScrollY.current = window.scrollY;
    setIsLightboxOpen(true);
  };

  const restoreScroll = () => {
    const y = savedScrollY.current;
    // Run after YARL removes its scroll-lock / restores focus, overriding any jump.
    requestAnimationFrame(() => window.scrollTo({ top: y, left: 0, behavior: "auto" }));
  };

  return (
    <>
      <CoverflowCarousel
        items={items}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        onSlideClick={openLightbox}
      />
      <GalleryLightbox
        items={items}
        isOpen={isLightboxOpen}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        onClose={() => setIsLightboxOpen(false)}
        onExited={restoreScroll}
      />
    </>
  );
}
