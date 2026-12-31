"use client";

import Dropdown from "@/components/layout/Dropdown";
import { CountryOptions } from "@/components/layout/LocaleMenus";
import { useLocale } from "@/components/layout/LocaleProvider";

/** Only United States availability is known, so other choices say so instead of implying the same list. */
export default function ChangeCountry() {
  const { country } = useLocale();
  const known = country === "United States";

  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
      <p role="status">
        Showing benefits for the United States.
        {!known && ` Benefits for ${country === "Other markets" ? "other markets" : country} are not confirmed yet.`}
      </p>
      <Dropdown
        chevron={false}
        label={<span className="link-redraw">Change country</span>}
        triggerClassName="py-1.5 font-semibold text-coral-deep"
        panelClassName="top-full left-0 pt-1"
      >
        <CountryOptions />
      </Dropdown>
    </div>
  );
}
