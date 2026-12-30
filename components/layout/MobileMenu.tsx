"use client";

import { ChevronDown, Menu, X, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import Logo from "@/components/ui/Logo";
import PlannedBadge from "@/components/ui/PlannedBadge";
import { megaMenus, savingsMenu, type MegaColumn } from "@/lib/megaMenu";
import { footerGroups, joinLink, signInLink, type NavLink } from "@/lib/navigation";

type Section = {
  title: string;
  icon: LucideIcon;
  planned?: boolean;
  overview?: NavLink;
  columns: { title?: string; items: Pick<MegaColumn["items"][number], "label" | "href" | "planned">[] }[];
};

/** Same order as the footer, using the richer header menu wherever there is one. */
const sections: Section[] = footerGroups.map(({ title, icon, planned, links }) => {
  const menu = [...megaMenus, savingsMenu].find(({ label }) => label === title);
  return { title, icon, planned, overview: menu?.overview, columns: menu?.columns ?? [{ items: links }] };
});

const linkClass = "flex items-center gap-2 py-2.5 pl-12 transition-colors duration-200 hover:text-coral";

/** Slide-in menu for screens too narrow for the full navigation. */
export default function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  // Growing the window past the breakpoint would leave the page locked behind a hidden menu.
  useEffect(() => {
    const wide = matchMedia("(min-width: 80rem)");
    const close = () => dialog.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => dialog.current?.showModal()}
        className="grid size-11 place-items-center rounded-full transition-colors duration-200 hover:bg-coral/10 hover:text-coral-deep"
      >
        <Menu aria-hidden className="size-6" />
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={() => setOpenGroup(null)}
        onClick={(event) => {
          const target = event.target as Element;
          if (target === dialog.current || target.closest("a")) dialog.current?.close();
        }}
        className="on-dark mr-0 ml-auto h-dvh max-h-none w-full max-w-md translate-x-full overscroll-contain bg-navy text-white transition-all transition-discrete duration-500 ease-swift backdrop:bg-navy/0 backdrop:transition-all backdrop:transition-discrete backdrop:duration-500 open:translate-x-0 open:backdrop:bg-navy/60 starting:open:translate-x-full starting:open:backdrop:bg-navy/0"
      >
        <div className="flex min-h-full flex-col px-5 pb-8">
          <div className="sticky top-0 z-10 flex h-18 shrink-0 items-center justify-between bg-navy">
            <Logo tone="dark" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => dialog.current?.close()}
              className="-mr-2 grid size-11 place-items-center rounded-full transition duration-300 hover:rotate-90 hover:bg-white/10"
            >
              <X aria-hidden className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile">
            <ul className="divide-y divide-white/12">
              {sections.map(({ title, icon: Icon, planned, overview, columns }) => {
                const open = openGroup === title;
                return (
                  <li key={title}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenGroup(open ? null : title)}
                      className="flex w-full items-center gap-3 py-3.5 text-left font-heading text-lg font-semibold transition-colors duration-200 hover:text-coral"
                    >
                      <span className="grid size-9 place-items-center rounded-[10px] bg-tile text-coral">
                        <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                      </span>
                      {title}
                      {planned && <PlannedBadge />}
                      <ChevronDown
                        aria-hidden
                        className={`ml-auto size-5 transition-transform duration-300 ease-swift ${open ? "-rotate-180" : ""}`}
                      />
                    </button>
                    <div className="collapse-y" data-open={open} inert={!open}>
                      <div>
                        {overview && (
                          <Link href={overview.href} prefetch={false} className={`${linkClass} font-semibold text-coral`}>
                            {overview.label}
                          </Link>
                        )}
                        {columns.map((column, c) => (
                          <div key={column.title ?? c} className="last:pb-4">
                            {column.title && (
                              <p className="pt-3 pb-1 pl-12 text-sm font-semibold text-white/70">{column.title}</p>
                            )}
                            <ul>
                              {column.items.map((item) => (
                                <li key={item.label}>
                                  {item.href ? (
                                    <Link href={item.href} prefetch={false} className={`${linkClass} text-white/90`}>
                                      {item.label}
                                      {item.planned && <PlannedBadge />}
                                    </Link>
                                  ) : (
                                    <span className="block py-2.5 pl-12 text-white/60">{item.label} (not available yet)</span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
            <Link
              href={signInLink.href}
              className="grid h-13 place-items-center rounded-full border border-white/45 font-semibold transition-colors duration-200 hover:border-coral hover:text-coral"
            >
              {signInLink.label}
            </Link>
            <ButtonLink href={joinLink.href} variant="coralOnDark" arrow={false} className="px-4">
              {joinLink.label}
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </div>
  );
}
