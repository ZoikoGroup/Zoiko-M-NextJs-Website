"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import StatusTag from "@/components/ui/StatusTag";
import { benefitGroups } from "@/lib/benefits";

const items = benefitGroups.flatMap((group) => group.benefits.map((benefit) => ({ ...benefit, group })));
const photos = items.flatMap(({ photo }) => (photo ? [photo] : []));
const DEFAULT_PHOTO = "/home/dial-airport-traveller.webp";

const STEP = 360 / items.length;
const SIZE = 640;
const ARC_RADIUS = 312;

/** Point at `angle` degrees clockwise from the top. Rounded so server and browser markup agree. */
const point = (angle: number, radius: number, centre: number) => {
  const radians = (angle * Math.PI) / 180;
  return [centre + radius * Math.sin(radians), centre - radius * Math.cos(radians)].map((value) => value.toFixed(2));
};

const arc = (from: number, to: number) =>
  `M${point(from, ARC_RADIUS, SIZE / 2)}A${ARC_RADIUS} ${ARC_RADIUS} 0 0 1 ${point(to, ARC_RADIUS, SIZE / 2)}`;

export default function MembershipDial() {
  const dial = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragging = useRef(false);
  const [{ index, rotation }, setState] = useState({ index: 1, rotation: STEP });
  const [paused, setPaused] = useState(false);
  const active = items[index];

  const select = (next: number) =>
    setState((current) => {
      if (next === current.index) return current;
      // Turn the pointer the short way round.
      const steps = ((next - current.index + items.length * 1.5) % items.length) - items.length / 2;
      return { index: next, rotation: current.rotation + steps * STEP };
    });

  const selectAt = (event: React.PointerEvent) => {
    const box = dial.current!.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height / 2);
    const distance = Math.hypot(x, y) / (box.width / 2);
    if (distance < 0.5 || distance > 1.1) return false;
    // The ring turns on its own, so measure from where its top is right now.
    const { a, b } = new DOMMatrix(getComputedStyle(ring.current!).transform);
    const turned = (Math.atan2(b, a) * 180) / Math.PI;
    const angle = (Math.atan2(x, -y) * 180) / Math.PI - turned + 720;
    select(Math.round(angle / STEP) % items.length);
    return true;
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (index + move + items.length) % items.length;
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="dial-title" className="on-dark overflow-hidden bg-navy py-20 text-white md:py-24">
      <div className="container-page">
        <Reveal className="max-w-[47rem]">
          <h2 id="dial-title" className="section-title">
            Everything connects
            <br /> to one membership
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85">
            Turn the dial to see what sits in each group. White circles are open in the United States. Dark ones are planned.
          </p>
        </Reveal>

        <div className="mt-10 grid items-center gap-14 lg:mt-4 lg:grid-cols-[1.15fr_1fr] lg:gap-20 xl:gap-32">
          <Reveal plain>
            <div
              ref={dial}
              onPointerDown={(event) => {
                if (event.button === 0) dragging.current = selectAt(event);
              }}
              onPointerMove={(event) => {
                if (event.buttons === 1 && dragging.current) selectAt(event);
              }}
              onPointerUp={() => {
                // After a drag, focus is still on the circle where it began. A plain tap or click needs no help.
                const focused = document.activeElement;
                if (dragging.current && focused?.role === "tab" && focused !== tabs.current[index]) {
                  tabs.current[index]?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
                }
                dragging.current = false;
              }}
              onDragStart={(event) => event.preventDefault()}
              data-paused={paused}
              className="dial relative mx-auto aspect-square w-full max-w-[38rem] touch-pan-y select-none"
            >
              <div ref={ring} className="dial-ring pointer-events-none absolute inset-0">
                <svg aria-hidden viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full overflow-visible">
                  {benefitGroups.map(({ name, color }, i) => (
                    <path
                      key={name}
                      d={arc(i * 90 - 12, i * 90 + 72)}
                      pathLength={1}
                      fill="none"
                      stroke={color}
                      strokeWidth={active.group.name === name ? 13 : 8}
                      strokeLinecap="round"
                      className="dial-arc"
                      style={{ "--i": i } as React.CSSProperties}
                    />
                  ))}
                  <line
                    x1="320"
                    x2="320"
                    y1="164"
                    y2="110"
                    stroke={active.group.color}
                    strokeWidth="4"
                    className="dial-pointer"
                    style={{ transform: `rotate(${rotation}deg)` }}
                  />
                </svg>

                <div role="tablist" aria-label="Membership benefits" onKeyDown={onKeyDown}>
                  {items.map(({ name, icon: Icon, available, group }, i) => {
                    const selected = i === index;
                    const [left, top] = point(i * STEP, 38.8, 50);
                    return (
                      <button
                        key={name}
                        ref={(element) => {
                          tabs.current[i] = element;
                        }}
                        type="button"
                        role="tab"
                        id={`dial-tab-${i}`}
                        aria-selected={selected}
                        aria-controls="dial-panel"
                        aria-label={`${name}, ${available ? "available" : "planned"}`}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => select(i)}
                        style={
                          {
                            left: `${left}%`,
                            top: `${top}%`,
                            "--i": i,
                            backgroundColor: selected ? group.color : undefined,
                          } as React.CSSProperties
                        }
                        className={`dial-item pointer-events-auto absolute grid size-[13.6%] -translate-1/2 place-items-center rounded-full focus-visible:rounded-full ${
                          selected
                            ? "scale-112 text-navy"
                            : available
                              ? "bg-white text-navy hover:scale-108"
                              : "bg-[#1d3650] text-white hover:scale-108 hover:bg-tile"
                        }`}
                      >
                        <Icon aria-hidden className="dial-icon size-[34%]" strokeWidth={1.7} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="dial-photo absolute inset-[24.5%] overflow-hidden rounded-full bg-tile">
                {photos.map((photo) => (
                  <Image
                    key={photo}
                    src={photo}
                    alt=""
                    fill
                    draggable={false}
                    sizes="310px"
                    className={`object-cover transition duration-700 ease-swift ${
                      photo === (active.photo ?? DEFAULT_PHOTO) ? "scale-100 opacity-100" : "scale-110 opacity-0"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label={paused ? "Start turning the dial" : "Stop turning the dial"}
                onClick={() => setPaused(!paused)}
                className="dial-toggle absolute right-0 bottom-0 grid size-11 place-items-center rounded-full border border-white/40 transition-colors duration-200 hover:border-mint hover:text-mint focus-visible:rounded-full"
              >
                {paused ? <Play aria-hidden className="size-4.5" /> : <Pause aria-hidden className="size-4.5" />}
              </button>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div id="dial-panel" role="tabpanel" aria-labelledby={`dial-tab-${index}`} className="min-h-[17.5rem]">
              <div key={index} className="dial-detail">
                <p className="flex items-center gap-3 font-semibold">
                  <span className="size-3 rounded-full" style={{ backgroundColor: active.group.color }} />
                  {active.group.name}
                </p>
                <h3 className="mt-3 font-sans text-3xl font-semibold tracking-tight md:text-[2.4rem] md:leading-tight">
                  {active.name}
                </h3>
                <p className="mt-3">
                  <StatusTag tone={active.available ? "available" : "planned"}>
                    {active.available ? "Available" : "Planned"}
                  </StatusTag>
                </p>
                <p className="mt-4 text-lg text-white/90">{active.description}</p>
                {active.supplier && <p className="mt-1.5 text-white/75">Proposed supplier: {active.supplier}</p>}
                <ButtonLink href={active.href} variant="outlineDark" arrow={false} className="mt-6">
                  See this benefit
                </ButtonLink>
              </div>
            </div>
            <dl className="mt-7 grid gap-x-8 gap-y-5 border-t border-white/20 pt-8 sm:grid-cols-2">
              {benefitGroups.map(({ name, summary, color }) => (
                <div key={name} className={`transition-opacity duration-300 ${active.group.name === name ? "" : "opacity-80"}`}>
                  <dt className="flex items-center gap-3 font-semibold">
                    <span className="size-2.5 rounded-full" style={{ backgroundColor: color }} />
                    {name}
                  </dt>
                  <dd className="mt-1 pl-5.5 text-[0.95rem] text-white/85">{summary}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
