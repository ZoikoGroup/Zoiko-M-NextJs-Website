"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { megaMenus } from "@/lib/megaMenu";
import { MegaColumns, MegaLayout, MegaOverview } from "./MegaPanel";
import MoreMenu from "./MoreMenu";

const OPEN_DELAY_MS = 90; // long enough to cross a neighbouring item on the way into the panel
const CLOSE_DELAY_MS = 200;
const labels = [...megaMenus.map(({ label }) => label), "More"];

/**
 * Main navigation with full-width panels. All panels sit on one shared white sheet,
 * so moving between items swaps the content without the sheet flickering.
 */
export default function MegaNav() {
  const nav = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [active, setActive] = useState<string | null>(null);
  const isOpen = active !== null;

  const change = (next: string | null, delay = 0) => {
    clearTimeout(timer.current);
    if (delay) timer.current = setTimeout(() => setActive(next), delay);
    else setActive(next);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!isOpen) return;
    const close = () => {
      clearTimeout(timer.current);
      setActive(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (nav.current?.contains(document.activeElement)) {
        nav.current.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
      }
      close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className="hidden xl:block"
      onPointerEnter={() => clearTimeout(timer.current)}
      onPointerLeave={(event) => event.pointerType === "mouse" && change(null, CLOSE_DELAY_MS)}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) change(null);
      }}
    >
      <div aria-hidden data-open={isOpen} className="mega-backdrop" />
      <div aria-hidden data-open={isOpen} className="mega-sheet" />

      <ul className="flex gap-4 min-[1400px]:gap-6">
        {labels.map((label, i) => {
          const open = active === label;
          const menu = megaMenus[i];
          return (
            <li key={label}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`mega-${i}`}
                onPointerEnter={(event) => event.pointerType === "mouse" && change(label, OPEN_DELAY_MS)}
                onPointerLeave={() => !isOpen && clearTimeout(timer.current)}
                onClick={(event) => {
                  // Hover already opened it for mouse users; a click shouldn't shut it again.
                  const mouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
                  change(open && !mouse ? null : label);
                }}
                className="group/trigger relative inline-flex h-20 items-center gap-1.5 text-[0.9rem] font-semibold whitespace-nowrap transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:z-10 after:h-1 after:scale-x-0 after:rounded-t-full after:bg-coral after:transition-transform after:duration-400 after:ease-swift hover:text-coral-deep aria-expanded:text-coral-deep aria-expanded:after:scale-x-100 min-[1400px]:text-base"
              >
                {label}
                <ChevronDown
                  aria-hidden
                  strokeWidth={2.2}
                  className="size-4 shrink-0 transition-transform duration-300 ease-swift group-aria-expanded/trigger:-rotate-180"
                />
              </button>
              <div
                id={`mega-${i}`}
                inert={!open}
                data-open={open}
                onClick={(event) => (event.target as Element).closest("a") && change(null)}
                className="mega-panel"
              >
                {menu ? (
                  <MegaLayout feature={menu.feature}>
                    <MegaOverview overview={menu.overview} />
                    <MegaColumns columns={menu.columns} />
                  </MegaLayout>
                ) : (
                  <MoreMenu open={open} />
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
