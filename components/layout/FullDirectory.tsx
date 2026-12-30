"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { allLinks } from "@/lib/allLinks";

/** Expands to an A to Z list of every page. */
export default function FullDirectory() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-12">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="full-directory"
        onClick={() => setOpen(!open)}
        className="group inline-flex items-center gap-3 py-2 font-heading font-bold transition-colors duration-200 hover:text-coral"
      >
        <span className="underline underline-offset-4">{open ? "Hide the full directory" : "Show the full directory"}</span>
        <ChevronDown
          aria-hidden
          className={`size-5 transition-transform duration-400 ease-swift ${open ? "-rotate-180" : "group-hover:translate-y-0.5"}`}
        />
      </button>
      <div id="full-directory" className="collapse-y" data-open={open} inert={!open}>
        <ul className="columns-1 gap-8 text-[0.95rem] min-[420px]:columns-2 lg:columns-4">
          {allLinks.map(({ label, href }) => (
            <li key={href} className="break-inside-avoid">
              <Link
                href={href}
                prefetch={false}
                className="inline-block py-2 text-white/85 transition-colors duration-200 hover:text-coral"
              >
                <span className="link-draw">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
