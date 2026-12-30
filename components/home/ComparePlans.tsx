"use client";

import { Check, ChevronDown, Minus } from "lucide-react";
import { useState } from "react";

const rows = [
  { feature: "Partner store offers", essential: true },
  { feature: "Monthly savings statement", essential: true },
  { feature: "Savings calculator", essential: true },
  { feature: "Mobile plan benefits", essential: false },
  { feature: "Travel data benefits", essential: false },
  { feature: "Entertainment benefits", essential: false },
];

function Included({ yes }: { yes: boolean }) {
  const Icon = yes ? Check : Minus;
  return (
    <td className="px-3 py-3.5">
      <Icon aria-hidden className={`mx-auto size-5 ${yes ? "text-coral-deep" : "text-navy/50"}`} />
      <span className="sr-only">{yes ? "Included" : "Not included"}</span>
    </td>
  );
}

/** Expands to a side-by-side table of the two plans. */
export default function ComparePlans() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-8">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="compare-table"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 py-1.5 font-semibold text-coral-deep"
      >
        <span className="link-redraw">Compare every benefit and limit</span>
        <ChevronDown aria-hidden className={`size-5 transition-transform duration-400 ease-swift ${open ? "-rotate-180" : ""}`} />
      </button>
      <div id="compare-table" className="collapse-y" data-open={open} inert={!open}>
        <div>
          <table className="mt-5 w-full max-w-[55rem] text-left">
            <thead>
              <tr className="border-b-2 border-navy">
                <th scope="col" className="py-3 font-semibold">
                  Benefit
                </th>
                <th scope="col" className="w-28 px-3 py-3 text-center font-semibold">
                  Essential
                </th>
                <th scope="col" className="w-28 px-3 py-3 text-center font-semibold">
                  Plus
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ feature, essential }) => (
                <tr key={feature} className="border-b border-navy/12 transition-colors duration-200 hover:bg-coral/5">
                  <th scope="row" className="py-3.5 font-normal">
                    {feature}
                  </th>
                  <Included yes={essential} />
                  <Included yes />
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-navy/75">Benefits vary by plan and location. Each benefit shows its own limit.</p>
        </div>
      </div>
    </div>
  );
}
