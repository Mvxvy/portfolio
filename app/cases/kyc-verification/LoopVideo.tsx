"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Silent looping clip. Loads and plays only while on screen, pauses on click,
 * and stays on the poster for people who asked for less motion.
 */
export function LoopVideo({
  name,
  alt,
  sizes,
  className,
}: {
  name: string;
  alt: string;
  sizes: string;
  className: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const stoppedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    stoppedByUser.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        // Rejected when the browser blocks autoplay: the poster and play button stay.
        else if (!stoppedByUser.current) video.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // "playing" can fire before a frame is painted, so the poster waits for a real one.
  const revealOnFirstFrame = (video: HTMLVideoElement) => {
    if (started) return;
    if ("requestVideoFrameCallback" in video) {
      video.requestVideoFrameCallback(() => setStarted(true));
    } else {
      setStarted(true);
    }
  };

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stoppedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-[8px] bg-[#eaeaea] ${className}`}
    >
      <video
        ref={ref}
        src={`/videos/case-kyc/${name}.mp4`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPlaying={(e) => revealOnFirstFrame(e.currentTarget)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <Image
        src={`/videos/case-kyc/${name}.jpg`}
        alt={alt}
        fill
        quality={90}
        sizes={sizes}
        className={`object-cover ${started ? "opacity-0" : ""}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause animation" : "Play animation"}
        className="absolute inset-0 cursor-pointer rounded-[8px] outline-offset-[-3px]"
      >
        <span
          className={`absolute right-[12px] bottom-[12px] grid size-[36px] place-items-center rounded-full bg-[#161616]/80 text-white transition-opacity duration-200 ${
            playing
              ? "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
              : "opacity-100"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
            {playing ? (
              <path d="M3 2h3v10H3zM8 2h3v10H8z" />
            ) : (
              <path d="M3.5 1.5v11l9-5.5z" />
            )}
          </svg>
        </span>
      </button>
    </div>
  );
}
