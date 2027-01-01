"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { benefitColumns, exploreColumns, SEARCH_HREF } from "@/lib/footer";
import type { NavLink } from "@/lib/navigation";

const linkClass =
  "inline-flex min-h-11 items-center py-1 text-left transition duration-300 ease-swift hover:translate-x-1 hover:text-coral-soft md:min-h-6.5 md:py-0.5";

function FooterLink({ label, href }: NavLink) {
  if (href === SEARCH_HREF)
    return (
      <button type="button" onClick={() => document.querySelector<HTMLButtonElement>('[aria-controls="menu-search"]')?.click()} className={linkClass}>
        <span className="link-draw">{label}</span>
      </button>
    );
  return (
    <Link href={href} prefetch={false} className={linkClass}>
      <span className="link-draw">{label}</span>
    </Link>
  );
}

const rows = { benefits: benefitColumns, explore: exploreColumns.slice(0, 6), company: exploreColumns.slice(6) };

/** Six columns on wide screens, fewer on tablets, and one tap-to-open list on phones. */
export default function FooterColumns({ row }: { row: keyof typeof rows }) {
  const [openColumn, setOpenColumn] = useState<string | null>(null);

  return (
    <div className="grid gap-x-5 max-md:divide-y max-md:divide-white/12 md:grid-cols-3 md:gap-y-10 xl:grid-cols-6">
      {rows[row].map(({ title, icon: Icon, overview, groups }, i) => {
        const open = openColumn === title;
        const id = `footer-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
        const heading = (
          <>
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-footer-icon text-coral-soft transition duration-400 ease-swift group-hover/col:-rotate-6 group-hover/col:bg-coral group-hover/col:text-navy md:size-7">
              <Icon aria-hidden className="size-4.5 md:size-4" strokeWidth={1.8} />
            </span>
            {title}
          </>
        );
        return (
          <Reveal key={title} delay={(i % 6) * 70} className="group/col min-w-0">
            <h3 className="text-base leading-tight font-bold">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setOpenColumn(open ? null : title)}
                className="flex w-full items-center gap-3 py-3.5 text-left md:hidden"
              >
                {heading}
                <ChevronDown
                  aria-hidden
                  className={`ml-auto size-5 transition-transform duration-400 ease-swift ${open ? "-rotate-180" : ""}`}
                />
              </button>
              <span className="hidden items-center gap-2.5 md:flex">{heading}</span>
            </h3>
            <div
              id={id}
              className={`text-[0.95rem] transition-[grid-template-rows,visibility] duration-500 ease-swift max-md:grid md:mt-2.5 md:text-[0.8125rem] ${
                open ? "max-md:grid-rows-[1fr]" : "max-md:invisible max-md:grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 max-md:overflow-hidden max-md:pl-11">
                {overview && (
                  <p className="font-semibold text-coral-soft">
                    <FooterLink {...overview} />
                  </p>
                )}
                {groups.map(({ title: groupTitle, links }, g) => (
                  <div key={groupTitle ?? g} className="pb-3 md:pb-2">
                    {groupTitle && <p className="pt-1.5 pb-0.5 text-sm font-bold md:text-xs">{groupTitle}</p>}
                    <ul className="text-white/90">
                      {links.map((item) => (
                        <li key={item.href}>
                          <FooterLink {...item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
