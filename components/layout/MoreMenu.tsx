"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { moreColumns, savingsMenu } from "@/lib/megaMenu";
import { MegaColumns, MegaLayout, MegaOverview, tileClass } from "./MegaPanel";

const SavingsIcon = savingsMenu.overview.icon;

/** Two-level menu: the first level lists everything, Savings opens a second level with a way back. */
export default function MoreMenu({ open }: { open: boolean }) {
  const [inSavings, setInSavings] = useState(false);
  const moveFocus = useRef(false);

  // Start from the first level again next time, once the closing animation is over.
  useEffect(() => {
    if (open) return;
    const timer = setTimeout(() => setInSavings(false), 300);
    return () => clearTimeout(timer);
  }, [open]);

  const go = (next: boolean) => {
    moveFocus.current = true;
    setInSavings(next);
  };
  // The button just pressed disappears, so hand focus to its counterpart.
  const takeFocus = (element: HTMLButtonElement | null) => {
    if (!element || !moveFocus.current) return;
    moveFocus.current = false;
    element.focus({ preventScroll: true });
  };

  return (
    <MegaLayout feature={savingsMenu.feature}>
      {inSavings ? (
        <div key="savings" className="mega-forward">
          <MegaOverview
            overview={savingsMenu.overview}
            before={
              <button
                ref={takeFocus}
                type="button"
                onClick={() => go(false)}
                className="group/back flex h-10 items-center gap-2 rounded-full border border-navy/50 px-4 text-[0.95rem] font-semibold transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:rounded-full"
              >
                <ArrowLeft aria-hidden className="size-4 transition-transform duration-300 ease-swift group-hover/back:-translate-x-1" />
                More
              </button>
            }
          />
          <MegaColumns columns={savingsMenu.columns} />
        </div>
      ) : (
        <div key="more" className="mega-back">
          <p className="flex min-h-13 items-center border-b border-navy/12 pb-3 font-heading text-xl font-bold text-coral-deep">More</p>
          <MegaColumns columns={moreColumns}>
            <div>
              <p className="mb-1.5 min-h-6 px-1.5 font-heading font-bold">{savingsMenu.label}</p>
              <button
                ref={takeFocus}
                type="button"
                onClick={() => go(true)}
                className="mega-item group/item flex w-full items-start gap-3 rounded-xl p-1.5 text-left"
              >
                <span className={tileClass}>
                  <SavingsIcon aria-hidden className="size-5" strokeWidth={1.7} />
                </span>
                <span>
                  <span className="flex items-center gap-2 text-[0.9375rem] leading-snug font-semibold transition-colors duration-200 group-hover/item:text-coral-deep">
                    {savingsMenu.overview.label}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-swift group-hover/item:translate-x-1" />
                  </span>
                  <span className="block text-sm leading-snug text-navy/70">{savingsMenu.overview.description}</span>
                </span>
              </button>
            </div>
          </MegaColumns>
        </div>
      )}
    </MegaLayout>
  );
}
