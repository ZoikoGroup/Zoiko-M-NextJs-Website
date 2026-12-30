"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import PlannedBadge from "@/components/ui/PlannedBadge";
import { allLinks } from "@/lib/allLinks";

export default function SearchDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = term ? allLinks.filter(({ label }) => label.toLowerCase().includes(term)) : [];

  return (
    <>
      <button
        type="button"
        aria-label="Search"
        onClick={() => dialog.current?.showModal()}
        className="group grid size-11 place-items-center rounded-full text-navy transition-colors duration-200 hover:bg-coral/10 hover:text-coral-deep focus-visible:rounded-full"
      >
        <Search aria-hidden className="size-5.5 transition-transform duration-300 ease-swift group-hover:scale-110 group-hover:-rotate-12" />
      </button>

      <dialog
        ref={dialog}
        aria-label="Search Zoiko M"
        onClose={() => setQuery("")}
        onClick={(event) => {
          const target = event.target as Element;
          if (target === dialog.current || target.closest("a")) dialog.current?.close();
        }}
        className="mx-auto mt-[10vh] mb-auto w-[min(92vw,40rem)] -translate-y-6 rounded-3xl bg-white text-navy opacity-0 shadow-2xl transition-all transition-discrete duration-300 ease-swift backdrop:bg-navy/0 backdrop:transition-all backdrop:transition-discrete backdrop:duration-300 open:translate-y-0 open:opacity-100 open:backdrop:bg-navy/70 starting:open:-translate-y-6 starting:open:opacity-0 starting:open:backdrop:bg-navy/0"
      >
        <div className="p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <Search aria-hidden className="ml-2 size-5 shrink-0 text-coral-deep" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search pages"
              placeholder="Search pages"
              className="h-12 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-navy/60"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={() => dialog.current?.close()}
              className="grid size-11 place-items-center rounded-full transition duration-300 hover:rotate-90 hover:bg-navy/8"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <p role="status" className={term && !results.length ? "px-2 pt-3 pb-2 text-navy/75" : "sr-only"}>
            {term && (results.length ? `${results.length} pages found` : `No pages match “${query.trim()}”.`)}
          </p>
          {results.length > 0 && (
            <ul className="mt-3 max-h-[50vh] overflow-y-auto border-t border-navy/10 pt-3">
              {results.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="group flex items-center gap-2 rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-coral/8 hover:text-coral-deep"
                  >
                    {item.label}
                    {item.planned && <PlannedBadge tone="light" />}
                    <ArrowRight aria-hidden className="ml-auto size-4 opacity-0 transition duration-300 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
