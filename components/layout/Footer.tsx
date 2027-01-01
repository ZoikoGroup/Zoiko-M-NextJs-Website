import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Logo from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import { legalLinks } from "@/lib/footer";
import { benefitsMenu } from "@/lib/megaMenu";
import { exploreLink, ZOIKO_GROUP_URL } from "@/lib/navigation";
import FooterColumns from "./FooterColumns";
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
          <path d={`M-100 60V50L0 36${WAVE_EDGE}L1540 -6V60Z`} fill="var(--color-footer-red)" />
          <path d={`M-100 50L0 36${WAVE_EDGE}L1540 -6`} fill="none" stroke="var(--color-coral)" strokeWidth="4" />
        </g>
      </svg>
      <div className="-mt-px bg-footer-red [&_:focus-visible]:outline-white">
        <Reveal className="container-page flex flex-col items-start justify-between gap-8 pt-12 pb-14 md:flex-row md:items-center md:pt-16">
          <div>
            <h2 id="footer-cta-title" className="text-3xl font-extrabold tracking-tight md:text-4xl">
              One membership. More ways to live.
            </h2>
            <p className="mt-3">Explore benefits, compare plans and discover your membership value.</p>
          </div>
          <ButtonLink href={exploreLink.href} variant="light" className="w-full sm:w-auto sm:min-w-76">
            {exploreLink.label}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

function Directory() {
  return (
    <nav aria-label="Footer" className="container-page pt-16 pb-12 md:pt-22">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 border-b border-white/15 pb-3">
        <div>
          <h2 className="text-xl font-bold">Benefits</h2>
          <p className="mt-1 text-[0.8125rem] text-white/70">Full global catalog · Services and partners vary by market</p>
        </div>
        <div className="flex flex-wrap gap-x-12 text-[0.8125rem] font-semibold text-coral-soft md:pr-6">
          {[benefitsMenu.overview, benefitsMenu.links[0]].map(({ label, href }) => (
            <Link key={href} href={href} prefetch={false} className="group inline-flex min-h-11 items-center gap-2 md:min-h-6.5">
              <span className="link-draw">{label}</span>
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-swift group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
      <div className="md:pt-4">
        <FooterColumns row="benefits" />
      </div>

      <h2 className="mt-8 border-t border-white/15 pt-4 pb-3 text-xl font-bold md:pb-4">Explore Zoiko M.</h2>
      <FooterColumns row="explore" />
      <div className="border-t border-white/15 md:mt-8 md:pt-5">
        <FooterColumns row="company" />
      </div>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="on-dark bg-footer text-white">
      <CallToAction />
      <Directory />
      <Headquarters />

      <div className="container-page pt-11 pb-10">
        <div className="grid gap-x-8 gap-y-9 md:grid-cols-2 xl:grid-cols-[1fr_auto_18.75rem]">
          <div>
            <Link href="/" aria-label="Zoiko M home" className="inline-block rounded bg-white px-4 py-1.5">
              <Logo />
            </Link>
            <p className="mt-1.5 text-sm text-white/85">Your lifestyle membership</p>
            <a
              href={ZOIKO_GROUP_URL}
              className="group mt-1.5 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-coral-soft"
            >
              <span className="link-draw">Part of Zoiko Group</span>
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-300 ease-swift group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
          <div className="max-xl:order-last md:max-xl:col-span-2">
            <h3 className="mb-2.5 text-sm font-bold xl:pl-9">Follow Zoiko M.</h3>
            <SocialLinks />
          </div>
          <div>
            <h3 className="mb-2.5 text-sm font-bold">Country, language and markets</h3>
            <FooterLocale />
          </div>
        </div>

        {/* Clipping hides the separator dot of whichever link starts a line. */}
        <ul className="mt-6 flex flex-wrap gap-x-7 overflow-clip border-t [overflow-clip-margin:8px] border-white/20 pt-4 text-[0.8125rem]">
          {legalLinks.map(({ label, href }) => (
            <li
              key={href}
              className="relative not-first:before:absolute not-first:before:top-1/2 not-first:before:-left-4 not-first:before:size-[3px] not-first:before:-translate-y-1/2 not-first:before:rounded-full not-first:before:bg-white/60"
            >
              <Link
                href={href}
                prefetch={false}
                className={`inline-flex min-h-11 items-center transition-colors duration-200 hover:text-coral-soft md:min-h-7 ${
                  href === "/cancel-membership" ? "font-semibold text-coral-soft" : ""
                }`}
              >
                <span className="link-draw">{label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 text-xs leading-relaxed text-white/70">
          <p>
            © {new Date().getFullYear()} Zoiko Group. All rights reserved.
            <br />
            Zoiko M. is part of Zoiko Group. Your contracting company and its registered details are stated in the applicable
            membership terms.
          </p>
          <p>Full catalog preview · Links, offers and channels appear only when approved.</p>
        </div>
      </div>
    </footer>
  );
}
