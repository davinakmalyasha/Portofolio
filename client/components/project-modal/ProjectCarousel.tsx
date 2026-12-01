"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProgressiveImage from "../ProgressiveImage";
import PlaceholderFigure from "./PlaceholderFigure";
import { getInitials } from "../../utils/initials";

interface ProjectCarouselProps {
  images: string[];
  title: string;
  captions?: string[];
}

export default function ProjectCarousel({
  images,
  title,
  captions,
}: ProjectCarouselProps): React.JSX.Element {
  const [index, setIndex] = useState<number>(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  // Preload only the current slide and its neighbours through the same
  // optimized pipeline next/image serves (AVIF/WebP, q85). Preloading every
  // slide up front downloaded megabytes of full-size PNGs on modal open.
  useEffect(() => {
    if (!images || images.length === 0) return;
    [index - 1, index, index + 1].forEach((i) => {
      const src = images[(i + images.length) % images.length];
      if (!src || src.toLowerCase().endsWith(".svg")) {
        // SVG diagrams pass through next/image unoptimized; the browser
        // cache from a plain preload is sufficient for these small files.
        if (src) {
          const img = new window.Image();
          img.src = src;
          img.onerror = () =>
            setImgErrors((prev) => ({ ...prev, [(i + images.length) % images.length]: true }));
        }
        return;
      }
      const img = new window.Image();
      img.src = `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=85`;
      img.onerror = () => setImgErrors((prev) => ({ ...prev, [(i + images.length) % images.length]: true }));
    });
  }, [images, index]);

  if (!images || images.length === 0) {
    return <div className="pm-carousel-empty">No screenshots available</div>;
  }

  const allFailed = images.every((_, idx) => imgErrors[idx]);
  const initials = getInitials(title);
  const handleNext = (): void => { if (!allFailed) setIndex((prev) => (prev + 1) % images.length); };
  const handlePrev = (): void => { if (!allFailed) setIndex((prev) => (prev - 1 + images.length) % images.length); };
  const showControls = images.length > 1 && !allFailed;

  const slideProps = {
    initial: { opacity: 0, scale: 0.98 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.98 },
    transition: { duration: 0.3, ease: "easeInOut" as const },
    drag: "x" as const,
    dragConstraints: { left: 0, right: 0 },
    dragElastic: 0.2,
    onDragEnd: (_: unknown, info: { offset: { x: number } }) => {
      if (info.offset.x < -50) handleNext();
      if (info.offset.x > 50) handlePrev();
    }
  };

  const centerStyle = {
    position: "relative" as const,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    width: "100%",
    height: "100%"
  };

  return (
    <div className="pm-carousel-container">
      <div className="pm-carousel-slider">
        <AnimatePresence mode="wait">
          {allFailed ? (
            <motion.div key="static-placeholder" className="pm-carousel-image" style={centerStyle} {...slideProps} drag={false}>
              <PlaceholderFigure label={initials} caption="PREVIEW PENDING" />
            </motion.div>
          ) : !imgErrors[index] ? (
            <motion.div
              key={`img-${index}`}
              className="pm-carousel-frame"
              style={centerStyle}
              {...slideProps}
            >
              <ProgressiveImage
                src={images[index]}
                alt={captions?.[index] ?? `${title} screenshot ${index + 1}`}
                className="pm-carousel-image"
                fill
                sizes="(max-width: 768px) 90vw, 900px"
                quality={85}
                priority
                pixelFit="contain"
                onError={() => setImgErrors((prev) => ({ ...prev, [index]: true }))}
              />
            </motion.div>
          ) : (
            <motion.div key={`placeholder-${index}`} className="pm-carousel-image" style={centerStyle} {...slideProps}>
              <PlaceholderFigure label={initials} caption={`SLIDE ${String(index + 1).padStart(2, "0")} UNAVAILABLE`} />
            </motion.div>
          )}
        </AnimatePresence>
        {showControls && (
          <>
            <button onClick={handlePrev} className="pm-carousel-btn prev-btn" aria-label="Previous Slide">⟨</button>
            <button onClick={handleNext} className="pm-carousel-btn next-btn" aria-label="Next Slide">⟩</button>
          </>
        )}
      </div>
      {showControls && (
        <div className="pm-carousel-dots">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`pm-carousel-dot ${i === index ? "active" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
      {captions?.[index] && (
        <p className="pm-carousel-caption" aria-live="polite">
          <span>{String(index + 1).padStart(2, "0")}</span>
          {captions[index]}
        </p>
      )}
    </div>
  );
}

