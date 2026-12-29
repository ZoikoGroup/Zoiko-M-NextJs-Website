"use client";

import { useEffect, useRef } from "react";

type Props = { children: React.ReactNode; className?: string; delay?: number; plain?: boolean };

/** Marks its element with data-shown on first scroll into view. `plain` skips the default rise. */
export default function Reveal({ children, className = "", delay = 0, plain = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.setAttribute("data-shown", "");
        observer.disconnect();
      },
      // The tall top margin also counts anything already scrolled past, so fast scrolling never leaves gaps.
      { threshold: 0.15, rootMargin: "100000px 0px 0px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${plain ? "" : "reveal"} ${className}`} style={{ "--delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}
