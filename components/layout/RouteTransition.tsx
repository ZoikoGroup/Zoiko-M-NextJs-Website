"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "cover" | "reveal";

const COVER_MS = 420;
const REVEAL_MS = 650;
const GIVE_UP_MS = 8000;

/** Returns the internal page a click leads to, or null if the browser should handle it. */
function pageTarget(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const anchor = event.target instanceof Element ? event.target.closest("a") : null;
  if (!anchor?.href || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return null;
  const url = new URL(anchor.href);
  if (url.origin !== location.origin || url.pathname === location.pathname) return null;
  return url.pathname + url.search + url.hash;
}

/** A teal wave covers the screen while the next page loads, then sweeps away. */
export default function RouteTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [coveredPath, setCoveredPath] = useState(pathname);
  const busy = useRef(false);

  // The new page is in place: start sweeping the cover away.
  if (coveredPath !== pathname) {
    setCoveredPath(pathname);
    if (phase === "cover") setPhase("reveal");
  }

  useEffect(() => {
    busy.current = phase === "cover";
    if (phase === "idle") return;
    const timer = setTimeout(() => setPhase("idle"), phase === "cover" ? GIVE_UP_MS : REVEAL_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout>;

    const onClick = (event: MouseEvent) => {
      const href = pageTarget(event);
      if (!href || reducedMotion.matches) return;
      event.preventDefault(); // next/link skips its own navigation when this is set
      if (busy.current) return;
      busy.current = true;
      setPhase("cover");
      router.prefetch(href);
      timer = setTimeout(() => router.push(href), COVER_MS);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(timer);
    };
  }, [router]);

  return (
    <div aria-hidden data-phase={phase} className="route-cover fixed inset-0 z-[90] grid place-items-center bg-teal text-teal">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[calc(100%-1px)] h-[60px] w-full">
        <path d="M0 60V40C240 5 480 0 740 28S1230 58 1440 12V60Z" fill="currentColor" />
        <path d="M0 40C240 5 480 0 740 28S1230 58 1440 12" fill="none" stroke="var(--color-mint)" strokeWidth="4" />
      </svg>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 top-[calc(100%-1px)] h-[60px] w-full">
        <path d="M0 0H1440V20C1230 58 1000 60 740 32S240 2 0 40Z" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 110 110" className="w-28 font-heading text-[100px] font-medium">
        <defs>
          <clipPath id="route-m">
            <text x="55" y="88" textAnchor="middle">
              M
            </text>
          </clipPath>
        </defs>
        <text x="55" y="88" textAnchor="middle" fill="#fff" fillOpacity=".2">
          M
        </text>
        <g clipPath="url(#route-m)">
          <path
            d={`M-10 48${"q40 -16 80 0t80 0".repeat(3)}V130H-10Z`}
            fill="var(--color-mint)"
            className="loader-drift"
          />
        </g>
      </svg>
    </div>
  );
}
