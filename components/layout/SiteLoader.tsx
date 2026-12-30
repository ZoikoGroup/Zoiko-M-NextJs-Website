"use client";

import { useEffect, useRef, useState } from "react";
import LogoWave from "@/components/ui/LogoWave";

/** Wavy bottom edge that trails each curtain as it lifts. */
function CurtainEdge({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={`absolute inset-x-0 top-[calc(100%-1px)] h-[9vw] w-full ${className}`}
    >
      <path d="M0 0H1440V30C1240 95 1010 100 740 55S230 5 0 62Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Intro shown on every full page load: the logo fills with a rising wave, then two curtains lift.
 * The timeline is pure CSS (globals.css), so it finishes even if JavaScript is slow or disabled.
 */
export default function SiteLoader() {
  const lastCurtain = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let active = true;
    const animations = lastCurtain.current?.getAnimations() ?? [];
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (active) setDone(true);
    });
    return () => {
      active = false;
    };
  }, []);

  if (done) return null;

  return (
    <div className="site-loader fixed inset-0 z-[100]" role="status">
      <span className="sr-only">Loading Zoiko M</span>
      <div ref={lastCurtain} className="curtain curtain-late absolute inset-0 bg-coral">
        <CurtainEdge className="text-coral" />
      </div>
      <div className="curtain absolute inset-0 grid place-items-center bg-navy">
        <CurtainEdge className="text-navy" />
        <div aria-hidden className="loader-mark w-[min(78vw,27rem)] text-center">
          <LogoWave rising />
          <p className="loader-tagline mt-4 text-sm text-white/75 sm:text-base">Your lifestyle membership</p>
        </div>
      </div>
    </div>
  );
}
