import {
  ArrowRight,
  BadgePercent,
  CalendarDays,
  CarFront,
  ChartNoAxesColumnIncreasing,
  HeartPulse,
  House,
  Plane,
  ShieldCheck,
  ShoppingBag,
  SquarePlay,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import StatusTag from "@/components/ui/StatusTag";
import { money, PLUS_FEE } from "@/lib/pricing";

const facts = [
  { icon: Wallet, label: "Paid plans", value: `From ${money(PLUS_FEE)} a month`, proposed: true },
  { icon: BadgePercent, label: "Plus tax", value: "Shown before you pay" },
  { icon: CalendarDays, label: "Renews monthly", value: "Cancel anytime" },
];

const categories = [
  { label: "Connectivity", href: "/mobile-connectivity", icon: ChartNoAxesColumnIncreasing },
  { label: "Travel", href: "/international-connectivity", icon: Plane },
  { label: "Shopping", href: "/shopping-consumer-products", icon: ShoppingBag },
  { label: "Entertainment", href: "/entertainment-media", icon: SquarePlay },
  { label: "Healthcare", href: "/healthcare-pharmacy", icon: HeartPulse, planned: true },
  { label: "Transport", href: "/transport-mobility", icon: CarFront, planned: true },
  { label: "Services", href: "/local-services", icon: House, planned: true },
  { label: "And more", href: "/all-benefits", icon: ShieldCheck },
];

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#eff4fb]">
      {/* Wide screens lay the text over the picture; smaller ones stack the two. */}
      <div className="relative bg-linear-to-b from-[#c3dff3] to-[#f3f5f9] xl:aspect-[1440/590]">
        <div className="relative z-10 xl:absolute xl:inset-0 xl:flex xl:items-center">
          <div className="container-page pt-12 pb-2 md:pt-16 xl:pt-0 xl:pb-10">
            <h1 className="text-[clamp(1.9rem,9.6vw,4rem)] leading-[1.05] font-bold tracking-[-0.03em] xl:text-[clamp(3.5rem,4.45vw,4rem)]">
              <span className="enter block">One membership.</span>
              <span className="enter block text-coral-deep [--i:1.5]">Savings you can see.</span>
            </h1>
            <p className="enter mt-5 max-w-[36rem] text-lg leading-snug md:text-xl [--i:3]">
              Connect, travel, shop and more, all in one membership. Discover real value, every month.
            </p>
            <div className="enter mt-7 flex flex-wrap items-center gap-x-9 gap-y-4 [--i:4.5]">
              <ButtonLink href="/compare-plans" className="h-14 px-8">
                See plans and prices
              </ButtonLink>
              <Link href="/all-benefits" className="group inline-flex items-center gap-3 font-semibold">
                <span className="flex items-center gap-3 border-b-2 border-coral pt-2 pb-1.5 transition-colors duration-300 group-hover:border-coral">
                  Explore benefits
                  <ArrowRight aria-hidden className="size-5 transition-transform duration-300 ease-swift group-hover:translate-x-1.5" />
                </span>
              </Link>
            </div>
            <ul className="enter mt-8 flex w-fit max-w-full flex-col gap-4 rounded-3xl bg-white/90 px-6 py-4 shadow-lg shadow-navy/8 backdrop-blur-md sm:flex-row sm:gap-0 sm:rounded-full sm:px-0 sm:py-3.5 [--i:6]">
              {facts.map(({ icon: Icon, label, value, proposed }) => (
                <li key={label} className="flex items-center gap-3 border-navy/25 sm:border-l sm:px-5 sm:first:border-0 sm:first:pl-6 sm:last:pr-7">
                  <Icon aria-hidden className="size-6 shrink-0 text-coral-deep" strokeWidth={1.7} />
                  <span className="leading-snug">
                    <span className="flex items-center gap-2 text-sm text-navy/75">
                      {label}
                      {proposed && <StatusTag tone="proposed">Proposed</StatusTag>}
                    </span>
                    <span className="block text-sm font-semibold sm:whitespace-nowrap">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hero-photo relative -mt-2 h-[21rem] sm:-mt-6 sm:h-[28rem] xl:absolute xl:inset-0 xl:mt-0 xl:h-auto">
          <Image
            src="/home/hero-one-membership.webp"
            alt="A smiling traveller with a backpack, surrounded by scenes of healthcare, travel, music, shopping and phone security"
            fill
            preload
            quality={90}
            sizes="(min-width: 80rem) 100vw, 1100px"
            className="hero-breathe object-cover object-[86%_100%] xl:object-bottom"
          />
        </div>
      </div>

      <div className="relative z-10 container-page -mt-1 bg-[#eff4fb] pt-5 pb-5">
        <ul className="grid grid-cols-2 gap-y-2 sm:grid-cols-4 xl:flex xl:justify-between">
          {categories.map(({ label, href, icon: Icon, planned }, i) => (
            <li
              key={label}
              style={{ "--i": 7 + i * 0.6 } as React.CSSProperties}
              className="enter border-navy/30 xl:flex-auto xl:border-l xl:pl-5 xl:first:border-0 xl:first:pl-0 xl:last:flex-none"
            >
              <Link href={href} prefetch={false} className="group inline-flex min-h-12 items-center gap-3 transition-colors duration-200 hover:text-coral-deep">
                <Icon
                  aria-hidden
                  strokeWidth={1.7}
                  className="size-5.5 shrink-0 transition-transform duration-400 ease-swift group-hover:-translate-y-1 group-hover:scale-110"
                />
                <span className="text-[0.9rem] leading-tight font-semibold">
                  {label}
                  {planned && <span className="mt-0.5 block text-xs font-normal text-navy/70">Planned</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-center text-sm text-navy/70">Benefits vary by plan and location.</p>
      </div>
    </section>
  );
}
