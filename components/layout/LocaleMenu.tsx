"use client";

import { Globe, Languages } from "lucide-react";
import { useState } from "react";
import { localeFeature } from "@/lib/megaMenu";
import { MenuPanel, MenuTrigger, useHeaderMenus } from "./HeaderMenus";
import { countries, languages, useLocale } from "./LocaleProvider";
import { MegaHeading, MegaLayout } from "./MegaPanel";

type ChoiceProps = { legend: string; name: string; options: string[]; value: string; onChange: (value: string) => void };

function Choice({ legend, name, options, value, onChange }: ChoiceProps) {
  return (
    <fieldset>
      <legend className="mb-1.5 font-heading font-bold">{legend}</legend>
      {options.map((option) => (
        <label key={option} className="flex cursor-pointer items-center gap-3 py-2 text-[0.95rem] transition-colors duration-200 hover:text-coral-deep">
          <input
            type="radio"
            name={name}
            checked={option === value}
            onChange={() => onChange(option)}
            className="size-4.5 shrink-0 cursor-pointer appearance-none rounded-full border border-navy/45 transition-all duration-200 checked:border-[5px] checked:border-coral-deep focus-visible:rounded-full"
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}

/** Mounted fresh each time the menu opens, so an unconfirmed choice is dropped. */
function LocaleForm() {
  const locale = useLocale();
  const { close } = useHeaderMenus();
  const [country, setCountry] = useState(locale.country);
  const [language, setLanguage] = useState(locale.language);

  return (
    <form
      className="mt-5 max-w-3xl"
      onSubmit={(event) => {
        event.preventDefault();
        locale.setCountry(country);
        locale.setLanguage(language);
        close();
      }}
    >
      <div className="grid grid-cols-2 gap-6">
        <Choice legend="Country or region" name="header-country" options={countries} value={country} onChange={setCountry} />
        <Choice legend="Language" name="header-language" options={languages} value={language} onChange={setLanguage} />
      </div>
      <button
        type="submit"
        className="btn-wave mt-5 h-12 w-full rounded-full bg-navy font-semibold text-white [--btn-fill:var(--color-coral)] hover:text-navy focus-visible:rounded-full"
      >
        Confirm selection
      </button>
    </form>
  );
}

/** Country and language buttons in the top bar. Both open the same menu. */
export default function LocaleMenu({ triggerClassName }: { triggerClassName: string }) {
  const { country, language } = useLocale();
  const { active } = useHeaderMenus();
  const [visits, setVisits] = useState(0);
  const [wasOpen, setWasOpen] = useState(false);
  const open = active === "locale";
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setVisits(visits + 1);
  }

  return (
    <>
      <MenuTrigger id="locale" className={triggerClassName}>
        <Globe aria-hidden className="size-4.5" strokeWidth={1.7} />
        {country}
      </MenuTrigger>
      <MenuTrigger id="locale" className={triggerClassName}>
        <Languages aria-hidden className="size-4.5" strokeWidth={1.7} />
        {language.split(" (")[0]}
      </MenuTrigger>
      <MenuPanel id="locale">
        <MegaLayout feature={localeFeature}>
          <MegaHeading icon={Globe} label="Country & language" href="/country-language" description="Choose where you live and how you read." />
          <LocaleForm key={visits} />
        </MegaLayout>
      </MenuPanel>
    </>
  );
}
