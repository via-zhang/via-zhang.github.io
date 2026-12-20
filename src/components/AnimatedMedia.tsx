"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

type AnimatedMediaProps = {
  sources: { src: string; type: string }[];
  poster: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
};

// A looping animation (converted from a GIF). It plays only while on screen, and never on its own
// for people who prefer reduced motion. A button pauses and plays it.
export function AnimatedMedia({
  sources,
  poster,
  alt,
  width,
  height,
  className,
}: AnimatedMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  // "auto" plays unless the visitor prefers reduced motion; the button sets "play" or "pause"
  const [choice, setChoice] = useState<"auto" | "play" | "pause">("auto");
  const [visible, setVisible] = useState(false);
  const wantsPlay = choice === "play" || (choice === "auto" && !reducedMotion);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(videoRef.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current!;
    if (visible && wantsPlay) video.play().catch(() => setChoice("pause"));
    else video.pause();
  }, [visible, wantsPlay]);

  return (
    // A span, so the animation can sit inside a paragraph of Markdown
    <span className="relative block">
      <video
        ref={videoRef}
        aria-label={alt}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        className={className}
      >
        {sources.map((source) => (
          <source key={source.type} src={source.src} type={source.type} />
        ))}
      </video>
      <button
        type="button"
        aria-pressed={!wantsPlay}
        onClick={() => setChoice(wantsPlay ? "pause" : "play")}
        className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full bg-navy/80 text-on-navy backdrop-blur transition-colors hover:bg-navy"
      >
        <span className="sr-only">Pause animation</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="currentColor"
        >
          {!wantsPlay ? (
            <path d="M8 5v14l11-7z" />
          ) : (
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          )}
        </svg>
      </button>
    </span>
  );
}
