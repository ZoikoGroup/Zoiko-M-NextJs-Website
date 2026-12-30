import Image from "next/image";
import CheckItem from "@/components/ui/CheckItem";
import Reveal from "@/components/ui/Reveal";
import StatusTag from "@/components/ui/StatusTag";
import TextLink from "@/components/ui/TextLink";
import { benefitGroups, type Benefit } from "@/lib/benefits";
import ChangeCountry from "./ChangeCountry";

const all = benefitGroups.flatMap(({ benefits }) => benefits);
const find = (name: string) => all.find((benefit) => benefit.name === name)!;
const planned = [
  "Broadband and telecom",
  "Local services",
  "Food and essentials",
  "Digital services and protection",
  "Personal care and wellness",
  "Accommodation and travel",
  "Transport and mobility",
  "Healthcare and pharmacy",
].map(find);

type Card = { benefit: Benefit; photo: string; tone: "navy" | "tint" | "white" | "coral"; points?: string[] };

const cards: Card[] = [
  {
    benefit: find("Mobile connectivity"),
    photo: "/home/benefit-mobile-connectivity.webp",
    tone: "navy",
    points: [
      "A member benefit on eligible phone plans",
      "The saving compared with what a non-member could pay on the same day",
      "One line on your monthly statement",
    ],
  },
  { benefit: find("International connectivity"), photo: "/home/benefit-international-connectivity.webp", tone: "tint" },
  { benefit: find("Entertainment and media"), photo: "/home/benefit-entertainment.webp", tone: "white" },
  {
    benefit: find("Shopping and consumer products"),
    photo: "/home/benefit-shopping.webp",
    tone: "coral",
    points: ["Offers from outside partner stores", "The store named on every offer", "The limit and end date on the offer itself"],
  },
];

const tones = {
  navy: { card: "on-dark bg-navy text-white", icon: "text-coral", link: "text-white" },
  coral: { card: "on-coral bg-coral text-navy", icon: "text-navy", link: "text-navy" },
  tint: { card: "bg-blush-deep", icon: "text-coral-deep", link: "text-coral-deep" },
  white: { card: "bg-white ring-1 ring-inset ring-navy/15", icon: "text-coral-deep", link: "text-coral-deep" },
};

function BenefitCard({ benefit, photo, tone, points }: Card) {
  const { name, href, icon: Icon, description, supplier } = benefit;
  const style = tones[tone];
  const wide = Boolean(points);

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[1.75rem] transition duration-500 ease-swift hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy/20 ${
        wide ? "md:flex-row" : ""
      } ${style.card}`}
    >
      <div className={`relative shrink-0 overflow-hidden ${wide ? "aspect-[4/3.4] md:aspect-auto md:w-[54%]" : "aspect-[520/325]"}`}>
        <Image
          src={photo}
          alt=""
          fill
          sizes={wide ? "(min-width: 48rem) 420px, 100vw" : "(min-width: 64rem) 530px, 100vw"}
          className="photo-settle object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-start justify-between">
          <StatusTag tone="available">Available</StatusTag>
          <Icon
            aria-hidden
            strokeWidth={1.7}
            className={`size-6.5 transition-transform duration-500 ease-swift group-hover:scale-115 group-hover:-rotate-8 ${style.icon}`}
          />
        </div>
        <h3 className="mt-3 font-sans text-[1.35rem] leading-snug font-semibold tracking-tight">{name}</h3>
        <p className="mt-1.5">{description}</p>
        <p className="mt-3 text-sm">Proposed supplier: {supplier}</p>
        {points && (
          <ul className="mt-6 mb-8 space-y-3 border-t border-current/25 pt-6 text-[0.95rem] leading-relaxed">
            {points.map((point, i) => (
              <CheckItem key={point} index={i} tickClassName={style.icon}>
                {point}
              </CheckItem>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-3">
          <TextLink href={href} className={style.link}>
            See this benefit<span className="sr-only">: {name}</span>
          </TextLink>
        </div>
      </div>
    </article>
  );
}

export default function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="bg-white py-20 md:py-24">
      <div className="container-page">
        {/* Raised so the country list opens above the cards. */}
        <Reveal className="relative z-20">
          <h2 id="benefits-title" className="section-title">
            Benefits you can use today
          </h2>
          <ChangeCountry />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-[277fr_116fr_277fr]">
          {cards.map((card, i) => (
            <Reveal key={card.benefit.name} delay={(i % 2) * 130} className={card.points ? "md:col-span-2" : ""}>
              <BenefitCard {...card} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <h3 className="font-sans text-lg font-semibold">Not yet available in the United States</h3>
          <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
            {planned.map(({ name, href }) => (
              <li key={name}>
                <TextLink href={href} className="font-normal! text-navy hover:text-coral-deep">
                  {name}
                </TextLink>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <TextLink href="/check-availability">Tell me when these open</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
