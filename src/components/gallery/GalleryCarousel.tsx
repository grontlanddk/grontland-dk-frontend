"use client";

import { useEffect, useRef, useState } from "react";

import { CoverflowCarousel } from "./CoverflowCarousel";
import { GalleryLightbox } from "./GalleryLightbox";
import type { GalleryItem } from "./types";

export function GalleryCarousel({ items }: { items: GalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  /* yet-another-react-lightbox locks body scroll while open (yarl__no_scroll)
     and the document ends up at the top once it closes — so dismissing a photo
     (backdrop, ✕ or Esc) would "jump to top". We snapshot scrollY before opening
     and restore it the moment YARL releases the lock, via a MutationObserver on
     <body> — this fires for every close path, unlike the lightbox's own
     lifecycle callbacks which are inconsistent across close gestures. */
  const savedScrollY = useRef(0);

  const restoreScroll = () => {
    const y = savedScrollY.current;
    // rAF: run after any focus-return scroll YARL does on close, overriding it.
    requestAnimationFrame(() => window.scrollTo({ top: y, left: 0, behavior: "auto" }));
  };

  useEffect(() => {
    if (!isLightboxOpen) return;
    const body = document.body;
    const observer = new MutationObserver(() => {
      if (!body.classList.contains("yarl__no_scroll")) {
        restoreScroll();
        observer.disconnect();
      }
    });
    observer.observe(body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [isLightboxOpen]);

  if (!items.length) return null;

  const openLightbox = () => {
    savedScrollY.current = window.scrollY;
    setIsLightboxOpen(true);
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
