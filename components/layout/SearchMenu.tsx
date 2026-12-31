"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PlannedBadge from "@/components/ui/PlannedBadge";
import { allLinks } from "@/lib/allLinks";
import { quickLinks, searchFeature } from "@/lib/megaMenu";
import { MenuPanel, MenuTrigger, useHeaderMenus } from "./HeaderMenus";
import { MegaHeading, MegaItems, MegaLayout } from "./MegaPanel";

/** Search button and its menu: quick links until something is typed, then matching pages. */
export default function SearchMenu() {
  const input = useRef<HTMLInputElement>(null);
  const { active } = useHeaderMenus();
  const open = active === "search";
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = term ? allLinks.filter(({ label }) => label.toLowerCase().includes(term)) : [];

  useEffect(() => {
    if (open) {
      input.current?.focus({ preventScroll: true });
      return;
    }
    const timer = setTimeout(() => setQuery(""), 300); // after the closing animation
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <>
      <MenuTrigger
        id="search"
        clickOnly
        chevron={false}
        label="Search"
        className="size-11 justify-center rounded-full hover:bg-coral/10 hover:text-coral-deep focus-visible:rounded-full aria-expanded:text-coral-deep"
      >
        <Search
          aria-hidden
          className="size-5.5 transition-transform duration-300 ease-swift group-hover/trigger:scale-110 group-hover/trigger:-rotate-12"
        />
      </MenuTrigger>
      <MenuPanel id="search">
        <MegaLayout feature={searchFeature}>
          <MegaHeading icon={Search} label="Search Zoiko M" description="Find benefits, plans and help." />
          <div className="mt-5 flex h-13 items-center gap-3 rounded-xl border border-navy/20 bg-mist px-4 transition-colors duration-200 focus-within:border-coral-deep">
            <Search aria-hidden className="size-5 shrink-0" />
            <input
              ref={input}
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search benefits, plans and help"
              placeholder="Search benefits, plans and help"
              className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-navy/65"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
                className="-mr-2 grid size-9 place-items-center rounded-full transition duration-300 hover:rotate-90 hover:bg-navy/8"
              >
                <X aria-hidden className="size-4.5" />
              </button>
            )}
          </div>
          <p role="status" className={term && !results.length ? "px-1.5 pt-5 text-navy/75" : "sr-only"}>
            {term && (results.length ? `${results.length} pages found` : `No pages match “${query.trim()}”.`)}
          </p>
          {!term && (
            <div className="mt-5">
              <p className="mb-1.5 px-1.5 font-heading font-bold">Quick links</p>
              <MegaItems items={quickLinks} />
            </div>
          )}
          {results.length > 0 && (
            <ul className="mt-4 grid max-h-64 content-start gap-x-4 overflow-y-auto overscroll-contain sm:grid-cols-2">
              {results.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="group flex items-center gap-2 rounded-xl px-3 py-2.5 text-[0.95rem] transition-colors duration-200 hover:bg-coral/8 hover:text-coral-deep"
                  >
                    {item.label}
                    {item.planned && <PlannedBadge tone="light" />}
                    <ArrowRight aria-hidden className="ml-auto size-4 shrink-0 opacity-0 transition duration-300 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </MegaLayout>
      </MenuPanel>
    </>
  );
}
