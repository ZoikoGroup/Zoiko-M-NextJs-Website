import { Building2, CalendarClock, CircleDollarSign, DoorOpen, Minus, SquareCheck } from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import CheckItem from "@/components/ui/CheckItem";
import Reveal from "@/components/ui/Reveal";
import StatusTag from "@/components/ui/StatusTag";
import { money, PLUS_FEE } from "@/lib/pricing";
import ComparePlans from "./ComparePlans";

const beforeYouPay = [
  { icon: Building2, text: "The company you are buying from" },
  { icon: CircleDollarSign, text: "The full amount, with tax" },
  { icon: CalendarClock, text: "How often you pay, and the next payment date" },
  { icon: DoorOpen, text: "How to cancel, and any refund terms" },
  { icon: SquareCheck, text: "A separate, unticked choice to agree to renewal" },
];

const plans = [
  {
    name: "Essential",
    href: "/essential",
    audience: "For trying Zoiko M.",
    price: "$0",
    period: "a month",
    features: ["Partner store offers", "Monthly savings statement", "Savings calculator"],
    excluded: "Not included: mobile, travel data and entertainment benefits",
    terms: "No card needed. Nothing renews.",
    dark: false,
  },
  {
    name: "Plus",
    href: "/plus",
    audience: "For everyday use.",
    price: money(PLUS_FEE),
    period: "a month, plus tax",
    features: [<strong key="all">Everything in Essential</strong>, "Mobile plan benefits", "Travel data benefits", "Entertainment benefits"],
    terms: "An annual price will follow. Renews until you cancel. Cancel online.",
    dark: true,
  },
];

export default function Plans() {
  return (
    <section aria-labelledby="plans-title" className="bg-white py-20 md:py-20">
      <div className="container-page">
        <Reveal>
          <h2 id="plans-title" className="section-title">
            Choose your plan
          </h2>
          <p className="mt-4 text-navy/80">Prices for the United States. Your state’s tax is shown before you pay.</p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {plans.map(({ name, href, audience, price, period, features, excluded, terms, dark }, p) => (
            <Reveal key={name} delay={p * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] ring-1 ring-navy/20 transition duration-500 ease-swift hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy/20 hover:ring-coral">
                <div className={`px-6.5 pt-7 pb-6 ${dark ? "bg-navy text-white" : "bg-blush"}`}>
                  <h3 className="font-sans text-2xl font-semibold tracking-tight">{name}</h3>
                  <p className="mt-1">{audience}</p>
                  <p className="mt-4 flex items-baseline gap-3">
                    <span className="text-[2.9rem] leading-none font-bold tracking-[-0.04em]">{price}</span>
                    {period}
                  </p>
                  <p className="mt-3">
                    <StatusTag tone={dark ? "proposedOnDark" : "proposed"}>Proposed</StatusTag>
                  </p>
                </div>
                <div className="flex flex-1 flex-col px-6.5 pt-7 pb-6.5">
                  <ul className="space-y-3.5">
                    {features.map((feature, i) => (
                      <CheckItem key={i} index={i + p * 2}>
                        {feature}
                      </CheckItem>
                    ))}
                    {excluded && (
                      <li className="flex gap-3 text-navy/75">
                        <Minus aria-hidden className="mt-0.5 size-5 shrink-0" strokeWidth={1.8} />
                        {excluded}
                      </li>
                    )}
                  </ul>
                  <p className="mt-6 mb-7 text-sm leading-relaxed text-navy/75">{terms}</p>
                  <ButtonLink href={href} variant="outline" arrow={false} className="mt-auto w-full">
                    Choose {name}
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={240} className="md:max-xl:col-span-2">
            <div className="h-full rounded-[1.75rem] bg-[#f4f7f8] p-8">
              <h3 className="font-sans text-xl font-semibold tracking-tight">What you see before you pay</h3>
              <ul className="mt-5 space-y-4.5">
                {beforeYouPay.map(({ icon: Icon, text }) => (
                  <li key={text} className="group flex items-center gap-3.5 leading-relaxed">
                    <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-white text-coral-deep transition duration-300 ease-swift group-hover:scale-108 group-hover:bg-coral group-hover:text-navy">
                      <Icon aria-hidden className="size-5" strokeWidth={1.7} />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <ComparePlans />
      </div>
    </section>
  );
}
