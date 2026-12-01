"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Fill-mode: image absolutely fills the positioned parent. */
  fill?: boolean;
  /** Sized-mode intrinsic dimensions (used when fill is false). */
  width?: number;
  height?: number;
  sizes?: string;
  quality?: number;
  priority?: boolean;
  loading?: "lazy" | "eager";
  style?: React.CSSProperties;
  /**
   * Pixel-first reveal layer (tiny pixelated preview that settles and
   * dissolves as the full image fades in). Defaults to fill-mode, which is
   * exactly where parents are positioned. Needs a positioned parent.
   */
  withPixels?: boolean;
  /** object-fit for the pixel layer — match the full image's rendering. */
  pixelFit?: "cover" | "contain";
  /**
   * Deferred full image: mounts only the pixel layer (eager, sub-KB) at
   * first, then promotes to the full file after this many ms (idle-raced,
   * so a free main thread promotes sooner). Spreads fetch+decode across
   * frames; aligns with staggered entrances when set to idx * step.
   */
  revealDelay?: number;
  onError?: () => void;
}

/**
 * Image with a pixel-first loading reveal. While the full file travels, a
 * ~16px version of the same asset (a few hundred bytes via the optimizer)
 * renders upscaled and pixelated, drifts gently inward, then dissolves as
 * the full image fades in over it. SVGs skip the pixel layer (fade only).
 */
export default function ProgressiveImage({
  src,
  alt,
  className,
  fill,
  width,
  height,
  sizes,
  quality,
  priority,
  loading,
  style,
  withPixels,
  pixelFit,
  revealDelay,
  onError,
}: ProgressiveImageProps): React.JSX.Element {
  const isSvg = src.toLowerCase().endsWith(".svg");
  const [done, setDone] = useState(false);
  const [pixelFailed, setPixelFailed] = useState(false);
  const [settled, setSettled] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);
  // Deferred full: mount the pixel layer first, promote to the full file
  // after revealDelay (idle-raced). Without a delay this is true at once.
  const [fullReleased, setFullReleased] = useState(revealDelay == null);

  // Fresh source, fresh reveal: reset render-time (not in an effect) so a
  // reused instance (carousel slides, card fallback swaps) replays the
  // pixel-first animation instead of showing the finished state.
  if (prevSrc !== src) {
    setPrevSrc(src);
    setDone(false);
    setPixelFailed(false);
    setSettled(false);
    setFullReleased(revealDelay == null);
  }

  useEffect(() => {
    if (revealDelay == null || fullReleased) return;
    let idleId: number | undefined;
    const release = (): void => setFullReleased(true);
    if ("requestIdleCallback" in window) {
      idleId = (
        window as unknown as {
          requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
        }
      ).requestIdleCallback(release, { timeout: revealDelay });
    }
    const timer = setTimeout(release, revealDelay);
    return () => {
      clearTimeout(timer);
      if (idleId != null && "cancelIdleCallback" in window) {
        (
          window as unknown as {
            cancelIdleCallback: (id: number) => void;
          }
        ).cancelIdleCallback(idleId);
      }
    };
  }, [revealDelay, fullReleased, src]);

  // Let the pixel layer breathe for a beat, then settle it inward while the
  // full file is still travelling — the "growing" part of the reveal.
  useEffect(() => {
    if (done) return;
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => setSettled(true))
    );
    return () => cancelAnimationFrame(raf);
  }, [done, src]);

  const showPixels =
    (withPixels ?? fill ?? false) && !isSvg && !pixelFailed;
  const { opacity: baseOpacity = 1, ...restStyle } = style ?? {};

  return (
    <>
      {showPixels && (
        <Image
          src={src}
          alt=""
          aria-hidden="true"
          fill
          sizes="48px"
          loading={priority || revealDelay != null ? "eager" : loading}
          onError={() => setPixelFailed(true)}
          className={`px-pixels${settled ? " px-pixels-settled" : ""}${
            done ? " px-pixels-hide" : ""
          }`}
          style={{ objectFit: pixelFit ?? "cover" }}
        />
      )}
      {fill ? (
        fullReleased && (
          <Image
            src={src}
            alt={alt}
            className={className}
            fill
            sizes={sizes}
            quality={quality ?? 85}
            priority={priority}
            loading={loading}
            // Vectors bypass the optimizer (it rejects SVG); rendered as-is,
            // exactly like the pre-migration raw <img>.
            unoptimized={isSvg}
            onLoad={() => setDone(true)}
            onError={onError}
            style={{ ...restStyle, opacity: done ? baseOpacity : 0 }}
          />
        )
      ) : (
        (!revealDelay || fullReleased) && (
          <Image
            src={src}
            alt={alt}
            className={className ? `${className} px-fade` : "px-fade"}
            width={width}
            height={height}
            sizes={sizes}
            quality={quality ?? 85}
            priority={priority}
            loading={loading}
            unoptimized={isSvg}
            onLoad={() => setDone(true)}
            onError={onError}
            style={{ ...restStyle, opacity: done ? baseOpacity : 0 }}
          />
        )
      )}
    </>
  );
}
