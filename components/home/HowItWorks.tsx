import { Plane } from "lucide-react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import { EXAMPLE_TAX, money, PLUS_FEE } from "@/lib/pricing";

const SAVED = 900;
const PAID = PLUS_FEE + EXAMPLE_TAX;

function MiniTable({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-1.5 divide-y divide-navy/12">
      {rows.map(([label, value], i) => (
        <div key={label} className={`flex justify-between gap-4 py-2.5 last:pb-0 ${i === rows.length - 1 ? "font-semibold" : ""}`}>
          <dt className={i === rows.length - 1 ? "" : "text-navy/75"}>{label}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const steps = [
  {
    title: "Choose a plan",
    text: "See the price, tax and renewal date before you pay.",
    link: { label: "Compare plans", href: "/compare-plans" },
    photo: "/home/step-choose-a-plan.webp",
    offset: "",
    card: (
      <>
        <p className="font-semibold">Plus, monthly</p>
        <MiniTable
          rows={[
            ["Fee", money(PLUS_FEE)],
            ["Tax, example", money(EXAMPLE_TAX)],
            ["You pay today", money(PAID)],
          ]}
        />
      </>
    ),
  },
  {
    title: "Use your benefits",
    text: "Each benefit shows what qualifies and any limit.",
    link: { label: "Using benefits", href: "/all-benefits" },
    photo: "/home/step-use-your-benefits.webp",
    offset: "lg:mt-14",
    card: (
      <>
        <p className="flex items-center gap-2.5 font-semibold">
          <Plane aria-hidden className="size-4.5 text-coral-deep" strokeWidth={1.8} />
          Travel data
        </p>
        <MiniTable
          rows={[
            ["What qualifies", "Shown first"],
            ["Limit", "Shown first"],
            ["Counts on your statement", "Yes"],
          ]}
        />
      </>
    ),
  },
  {
    title: "Check your statement",
    text: "See what you paid and saved each month.",
    link: { label: "See a statement", href: "/monthly-savings-statement" },
    photo: "/home/step-check-your-statement.webp",
    offset: "lg:mt-28",
    card: (
      <>
        <p className="font-semibold">This month, example</p>
        <div className="mt-2.5 space-y-2 font-semibold text-white">
          <p className="chart-bar flex justify-between rounded-lg bg-coral px-3 text-navy py-2">
            Saved <span>{money(SAVED)}</span>
          </p>
          <p style={{ width: `${(PAID / SAVED) * 100}%` }} className="chart-bar flex justify-between rounded-lg bg-navy px-3 py-2 [--i:1]">
            Paid <span>{money(PAID)}</span>
          </p>
        </div>
      </>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-[#f4f7f8] py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <h2 id="how-title" className="section-title">
            How it works
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {steps.map(({ title, text, link, photo, offset, card }, i) => (
            <li key={title} className={offset}>
              <Reveal delay={i * 150} className="group">
                <div className="relative aspect-[411/444] overflow-hidden rounded-[1.75rem]">
                  <Image src={photo} alt="" fill sizes="(min-width: 64rem) 420px, (min-width: 48rem) 50vw, 100vw" className="photo-settle object-cover" />
                  <div className="step-card absolute inset-x-5 bottom-5 rounded-2xl bg-white p-4 text-[0.9rem] shadow-xl shadow-navy/20 transition-transform duration-500 ease-swift group-hover:-translate-y-2">
                    {card}
                  </div>
                </div>
                <p className="mt-6 font-semibold text-coral-deep">Step {i + 1}</p>
                <h3 className="mt-1 font-sans text-2xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-navy/80">{text}</p>
                <div className="mt-3">
                  <TextLink href={link.href}>{link.label}</TextLink>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
