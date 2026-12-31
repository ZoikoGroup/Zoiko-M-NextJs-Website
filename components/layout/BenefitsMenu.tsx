"use client";

import { ChevronRight, Info, MapPin } from "lucide-react";
import Link from "next/link";
import { benefitsMenu } from "@/lib/megaMenu";
import Dropdown from "./Dropdown";
import { CountryOptions } from "./LocaleMenus";
import { useLocale } from "./LocaleProvider";
import { MegaLink } from "./MegaPanel";

const { overview, groups, partners, note, links } = benefitsMenu;

/** The widest menu: every benefit in five columns, with partner benefits underneath. */
export default function BenefitsMenu() {
  const { country } = useLocale();
  const OverviewIcon = overview.icon;
  const PartnerIcon = partners.icon;

  return (
    <>
      <div className="on-dark bg-navy text-white">
        <div className="container-header flex items-center justify-between gap-6 py-3.5">
          <Link href={overview.href} prefetch={false} className="group/overview flex items-center gap-3.5">
            <OverviewIcon
              aria-hidden
              className="size-8 text-coral-soft transition-transform duration-500 ease-swift group-hover/overview:rotate-90"
              strokeWidth={1.6}
            />
            <span>
              <span className="block font-heading text-[1.375rem] leading-tight font-bold">{overview.label}</span>
              <span className="block text-sm text-white/85">{overview.description}</span>
            </span>
          </Link>
          <Dropdown
            className="shrink-0"
            triggerClassName="h-11 rounded-lg bg-white px-3.5 text-sm font-semibold text-coral-deep"
            panelClassName="top-full right-0 w-full min-w-60 pt-1"
            label={
              <>
                <span className="mr-1.5 flex items-center gap-2 border-r border-navy/15 pr-3 text-navy">
                  <MapPin aria-hidden className="size-4" />
                  {country}
                </span>
                Change location
              </>
            }
          >
            <CountryOptions />
          </Dropdown>
        </div>
      </div>

      <div className="container-header pt-4 pb-4">
        <div className="grid grid-cols-5 divide-x divide-navy/12">
          {groups.map(({ label, href, icon: Icon, items, suppliers }, g) => (
            <div key={href} className="px-3 first:pl-0 last:pr-0 min-[1400px]:px-3.5">
              <Link
                href={href}
                prefetch={false}
                className="group/item flex items-center gap-2.5 border-b border-navy/12 pb-2.5 font-heading text-lg leading-tight font-bold transition-colors duration-200 hover:text-coral-deep"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-blush text-coral-deep transition duration-300 ease-swift group-hover/item:bg-coral group-hover/item:text-navy">
                  <Icon aria-hidden className="size-5" strokeWidth={1.7} />
                </span>
                {label}
              </Link>
              <ul className="pt-1.5">
                {items.map(({ label: name, href: to, brands }, i) => (
                  <li key={to} className="mega-item" style={{ "--i": g + i * 0.6 } as React.CSSProperties}>
                    <Link
                      href={to}
                      prefetch={false}
                      className={`group/item flex items-center justify-between gap-1 text-[0.8125rem] leading-tight min-[1400px]:text-[0.84rem] ${
                        brands ? "min-h-10 py-1" : "min-h-8.5 py-1.5"
                      }`}
                    >
                      <span>
                        <span className={`transition-colors duration-200 group-hover/item:text-coral-deep ${brands ? "font-semibold" : ""}`}>
                          {name}
                        </span>
                        {brands && <span className="mt-0.5 block text-xs leading-tight text-coral-deep">{brands}</span>}
                      </span>
                      <ChevronRight
                        aria-hidden
                        className="size-3.5 shrink-0 text-navy/50 transition duration-300 ease-swift group-hover/item:translate-x-1 group-hover/item:text-coral-deep"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              {suppliers && (
                <p className="mt-1 border-t border-navy/12 pt-2 text-xs leading-snug text-navy/70">
                  <span className="block font-semibold text-coral-deep">{suppliers.title}</span>
                  {suppliers.brands}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="on-dark mt-3 grid grid-cols-4 divide-x divide-white/20 rounded-xl bg-navy px-5 py-3.5 text-white">
          <div>
            <p className="flex items-center gap-3 font-heading text-lg font-bold">
              <span className="grid size-9 place-items-center rounded-lg bg-blush text-coral-deep">
                <PartnerIcon aria-hidden className="size-5" strokeWidth={1.7} />
              </span>
              {partners.title}
            </p>
            <MegaLink {...partners.all} className="mt-1 text-coral-soft" />
          </div>
          {partners.groups.map(({ title, links: partnerLinks }) => (
            <div key={title} className="px-4 last:pr-0">
              <p className="text-sm font-semibold text-coral-soft">{title}</p>
              {partnerLinks.map((link) => (
                <MegaLink key={link.href} {...link} className="w-full justify-between text-white" />
              ))}
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-6">
          <p className="flex items-center gap-2 text-sm text-navy/70">
            <Info aria-hidden className="size-4 shrink-0" />
            {note}
          </p>
          <div className="flex shrink-0 gap-7">
            {links.map((link, i) => (
              <MegaLink key={link.href} {...link} className={i ? "text-coral-deep" : "text-navy"} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
