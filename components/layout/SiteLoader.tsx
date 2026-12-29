"use client";

import { useEffect, useRef, useState } from "react";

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

const WAVE = `M-10 12${"q40 -16 80 0t80 0".repeat(5)}V130H-10Z`;

/**
 * Intro shown on every full page load: the wordmark fills with a rising wave, then two curtains lift.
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
      <div ref={lastCurtain} className="curtain curtain-late absolute inset-0 bg-teal">
        <CurtainEdge className="text-teal" />
      </div>
      <div className="curtain absolute inset-0 grid place-items-center bg-navy">
        <CurtainEdge className="text-navy" />
        <div aria-hidden className="loader-mark w-[min(78vw,27rem)] text-center">
          <svg viewBox="0 0 440 110" className="w-full overflow-visible font-heading text-[100px] font-medium">
            <defs>
              <clipPath id="loader-zoiko">
                <text x="296" y="88" textAnchor="end">
                  Zoiko
                </text>
              </clipPath>
              <clipPath id="loader-m">
                <text x="322" y="88">
                  M
                </text>
              </clipPath>
            </defs>
            <g fill="#fff" fillOpacity=".14">
              <text x="296" y="88" textAnchor="end" className="loader-letter">
                Zoiko
              </text>
              <text x="322" y="88" className="loader-letter [--i:3]">
                M
              </text>
            </g>
            {[
              { clip: "loader-zoiko", fill: "#fff" },
              { clip: "loader-m", fill: "var(--color-mint)" },
            ].map(({ clip, fill }) => (
              <g key={clip} clipPath={`url(#${clip})`}>
                <g className="loader-fill">
                  <path d={WAVE} fill={fill} className="loader-drift" />
                </g>
              </g>
            ))}
          </svg>
          <p className="loader-tagline mt-4 text-sm text-white/75 sm:text-base">Your lifestyle membership</p>
        </div>
      </div>
    </div>
  );
}
