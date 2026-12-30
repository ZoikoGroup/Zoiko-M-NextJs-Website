import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Logo from "@/components/ui/Logo";
import PlannedBadge from "@/components/ui/PlannedBadge";
import Reveal from "@/components/ui/Reveal";
import { exploreLink, footerGroups, legalLinks, ZOIKO_GROUP_URL } from "@/lib/navigation";
import FullDirectory from "./FullDirectory";
import Headquarters from "./Headquarters";
import { FooterLocale } from "./LocaleMenus";
import SocialLinks from "./SocialLinks";

const WAVE_EDGE = "C150 15 300 7 450 7S870 38 1110 38 1350 28 1440 12";

function CallToAction() {
  return (
    <section aria-labelledby="footer-cta-title" className="overflow-hidden bg-white">
      <svg aria-hidden viewBox="0 0 1440 44" preserveAspectRatio="none" className="block h-8 w-full md:h-11">
        <g className="wave-sway">
          {/* Drawn wider than the view so the sway never shows an edge. */}
          <path d={`M-100 60V50L0 36${WAVE_EDGE}L1540 -6V60Z`} fill="var(--color-coral)" />
          <path d={`M-100 50L0 36${WAVE_EDGE}L1540 -6`} fill="none" stroke="var(--color-navy)" strokeWidth="4" />
        </g>
      </svg>
      <div className="on-coral -mt-px bg-coral text-navy">
        <Reveal className="container-page flex flex-col items-start justify-between gap-8 pt-14 pb-14 md:flex-row md:items-center md:pt-20">
          <div>
            <h2 id="footer-cta-title" className="text-3xl font-extrabold tracking-tight md:text-4xl">
              One membership. More ways to live.
            </h2>
            <p className="mt-3">Explore benefits, compare plans and discover your membership value.</p>
          </div>
          <ButtonLink href={exploreLink.href} variant="navy" className="w-full sm:w-auto sm:min-w-76">
            {exploreLink.label}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

function Directory() {
  return (
    <nav aria-label="Footer" className="container-page pt-16 pb-14 md:pt-18">
      <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14">
        {footerGroups.map(({ title, icon: Icon, planned, links }, i) => (
          <Reveal key={title} delay={(i % 4) * 90} className="group/col">
            <h3 className="flex items-center gap-x-3 gap-y-2 text-lg max-sm:flex-col max-sm:items-start font-bold lg:text-xl">
              <span className="grid size-10 place-items-center rounded-[10px] bg-tile text-coral transition duration-400 ease-swift group-hover/col:-rotate-6 group-hover/col:bg-coral group-hover/col:text-navy">
                <Icon aria-hidden className="size-5" strokeWidth={1.8} />
              </span>
              {title}
              {planned && <PlannedBadge />}
            </h3>
            <ul className="mt-3">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="inline-flex min-h-11 flex-wrap items-center gap-x-2 gap-y-1 py-1 text-[0.95rem] transition duration-300 ease-swift hover:translate-x-1 hover:text-coral"
                  >
                    <span className="link-draw">{item.label}</span>
                    {item.planned && <PlannedBadge />}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <FullDirectory />
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="on-dark bg-navy text-white">
      <CallToAction />
      <Directory />
      <Headquarters />

      <div className="container-page pt-11 pb-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          <div>
            <Link href="/" aria-label="Zoiko M home" className="inline-block">
              <Logo tone="dark" />
            </Link>
            <p className="mt-2 text-white/80">Your lifestyle membership</p>
            <a
              href={ZOIKO_GROUP_URL}
              className="mt-3 inline-block underline underline-offset-4 transition-colors duration-200 hover:text-coral"
            >
              Part of Zoiko Group
            </a>
          </div>
          <div className="lg:col-span-2">
            <h3 className="mb-3 text-lg font-bold">Follow Zoiko M</h3>
            <SocialLinks />
          </div>
          <div>
            <h3 className="mb-3 text-lg font-bold">Country and language</h3>
            <FooterLocale />
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-1 border-t border-white/20 pt-7 lg:grid-cols-4 lg:gap-x-8">
          {legalLinks.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                prefetch={false}
                className="group inline-flex min-h-11 items-center gap-3 text-[0.95rem] transition-colors duration-200 hover:text-coral"
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.8}
                  className="size-4.5 shrink-0 text-coral transition-transform duration-300 ease-swift group-hover:scale-120"
                />
                <span className="link-draw">{label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-[55rem] text-sm leading-relaxed text-white/75">
          Zoiko M is part of Zoiko Group. The company you contract with, its registration details and its registered office are
          published here before the first sale.
        </p>
      </div>
    </footer>
  );
}
