"use client";

import { Check, Globe } from "lucide-react";
import Dropdown from "./Dropdown";
import { countries, languages, useLocale } from "./LocaleProvider";

type OptionsProps = { title: string; options: string[]; value: string; onSelect: (value: string) => void };

function Options({ title, options, value, onSelect }: OptionsProps) {
  return (
    <div role="group" aria-label={title}>
      <p className="px-3 pt-1 pb-2 text-sm font-semibold text-navy/70">{title}</p>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          data-close
          aria-pressed={option === value}
          onClick={() => onSelect(option)}
          className="flex w-full items-center justify-between gap-6 rounded-xl px-3 py-2.5 text-left text-[0.95rem] whitespace-nowrap transition-colors duration-200 hover:bg-coral/8 hover:text-coral-deep aria-pressed:font-semibold"
        >
          {option}
          {option === value && <Check aria-hidden className="size-4 text-coral-deep" />}
        </button>
      ))}
    </div>
  );
}

const card = "rounded-2xl bg-white p-3 text-navy shadow-2xl ring-1 shadow-navy/20 ring-navy/8";

/** Country list on its own, for menus outside the header and footer. */
export function CountryOptions() {
  const { country, setCountry } = useLocale();
  return (
    <div className={card}>
      <Options title="Country" options={countries} value={country} onSelect={setCountry} />
    </div>
  );
}

/** Country and language menus in the top bar. */
export function TopBarLocale({ triggerClassName }: { triggerClassName: string }) {
  const { country, language, setLanguage } = useLocale();
  return (
    <>
      <Dropdown
        hover
        triggerClassName={triggerClassName}
        panelClassName="top-full right-0 pt-1"
        label={
          <>
            <Globe aria-hidden className="size-4.5" strokeWidth={1.7} />
            {country}
          </>
        }
      >
        <CountryOptions />
      </Dropdown>
      <Dropdown hover triggerClassName={triggerClassName} panelClassName="top-full right-0 pt-1" label={language}>
        <div className={`${card} min-w-44`}>
          <Options title="Language" options={languages} value={language} onSelect={setLanguage} />
        </div>
      </Dropdown>
    </>
  );
}

/** Combined "United States / English" selector in the footer; opens upwards. */
export function FooterLocale() {
  const { country, language, setCountry, setLanguage } = useLocale();
  return (
    <Dropdown
      triggerClassName="h-12 w-full rounded-xl border border-white/45 px-4 font-semibold hover:border-coral hover:text-coral [&>svg:last-child]:ml-auto"
      panelClassName="bottom-full left-0 w-full pb-2"
      label={
        <>
          <Globe aria-hidden className="mr-1 size-5" strokeWidth={1.7} />
          {country} / {language}
        </>
      }
    >
      <div className={`${card} space-y-2`}>
        <Options title="Country" options={countries} value={country} onSelect={setCountry} />
        <Options title="Language" options={languages} value={language} onSelect={setLanguage} />
      </div>
    </Dropdown>
  );
}
