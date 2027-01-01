"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { headquarters, routes } from "@/lib/headquarters";
import { MAP_DOTS_PATH } from "@/lib/worldMap";

/** Hovering an office card highlights its pin and route on the map. */
export default function Headquarters() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section aria-labelledby="headquarters-title" className="bg-footer-map py-14 md:py-16">
      <div className="container-page">
        <h2 id="headquarters-title" className="text-3xl font-extrabold tracking-tight">
          Zoiko Group headquarters
        </h2>

        <Reveal plain className="mx-auto mt-6 max-w-[1155px]">
          <svg
            viewBox="0 0 665 198"
            role="img"
            aria-label="World map linking the London headquarters with Sacramento, Bengaluru and Johannesburg"
            className="w-full overflow-visible"
          >
            <path
              d={MAP_DOTS_PATH}
              className="map-dots"
              stroke="#3f6489"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
            />
            {routes.map(({ city, path }, i) => (
              <g key={city}>
                {/* The dashed line is revealed by a solid one drawn inside the mask. */}
                <mask id={`route-${city}`} maskUnits="userSpaceOnUse" x="0" y="-10" width="665" height="220">
                  <path d={path} pathLength={1} className="map-route" stroke="#fff" strokeWidth="8" fill="none" />
                </mask>
                <path
                  d={path}
                  mask={`url(#route-${city})`}
                  stroke="var(--color-coral-soft)"
                  strokeWidth={active === city ? 1.8 : 0.9}
                  strokeOpacity={active === city ? 1 : 0.75}
                  strokeDasharray="3 2.6"
                  fill="none"
                  className="transition-all duration-300"
                />
                <circle
                  r="2"
                  fill="#fff"
                  className="map-traveller"
                  style={{ offsetPath: `path("${path}")`, "--delay": `${2.6 + i * 1.2}s` } as React.CSSProperties}
                />
              </g>
            ))}
            {headquarters.map(({ city, x, y }, i) => (
              <g key={city} className="map-pin" style={{ "--delay": `${city === "London" ? 0.8 : 2 + i * 0.12}s` } as React.CSSProperties}>
                <circle cx={x} cy={y} r="7" fill="var(--color-coral-soft)" className="map-pulse" style={{ animationDelay: `${i * 0.5}s` }} />
                <circle
                  cx={x}
                  cy={y}
                  r={active === city ? 10 : 7}
                  fill="var(--color-coral-soft)"
                  fillOpacity={active === city ? 0.5 : 0.3}
                  className="transition-all duration-300"
                />
                <circle cx={x} cy={y} r="3.8" fill="var(--color-footer)" />
                <circle cx={x} cy={y} r="2.7" fill="var(--color-coral-soft)" />
              </g>
            ))}
          </svg>
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {headquarters.map(({ city, role, place }, i) => (
            <li key={city}>
              <Reveal delay={i * 90} className="h-full">
                <div
                  onPointerEnter={() => setActive(city)}
                  onPointerLeave={() => setActive(null)}
                  className="group flex h-full items-start gap-4 rounded-2xl bg-footer-card p-5 transition duration-400 ease-swift hover:-translate-y-1.5 hover:bg-footer-pin hover:shadow-xl hover:shadow-black/20"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-footer-pin text-coral-soft transition-colors duration-300 group-hover:bg-coral group-hover:text-navy">
                    <MapPin aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-sm text-coral-soft">{role}</p>
                    <p className="mt-0.5 font-heading text-2xl font-bold tracking-tight">{city}</p>
                    <p className="mt-0.5 text-[0.95rem] text-white/90">{place}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
