import { DoorOpen, Lock, Tag } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";

const suppliers = [
  { group: "Connect", names: "Zoiko Mobile, Zoiko Orbit, Zoiko Broadband, Zoiko Telecom" },
  { group: "Go", names: "BookingOrbit, DriverXtra" },
  { group: "Live", names: "Noxx, Dermisque, Supremo" },
  { group: "Enjoy", names: "Zoiko TV, Zoiko Media, Zoiko Tech" },
];

const promises = [
  {
    icon: Tag,
    title: "The price comes first",
    text: "You see the fee, tax and renewal date before you enter a card.",
    link: { label: "See how joining works", href: "/how-it-works" },
  },
  {
    icon: DoorOpen,
    title: "Leaving is easy",
    text: "Cancel online in no more steps than it took to join.",
    link: { label: "See how to cancel", href: "/cancel-membership" },
  },
  {
    icon: Lock,
    title: "Your brands stay separate",
    text: "Zoiko companies do not share your details without a stated reason or your permission.",
    link: { label: "Read about privacy", href: "/privacy-notice" },
  },
];

export default function WhoRuns() {
  return (
    <section aria-labelledby="who-title" className="bg-white py-20 md:py-24">
      <div className="container-page">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 id="who-title" className="section-title">
              Who runs Zoiko M
            </h2>
            <p className="mt-5 max-w-[37rem] text-lg leading-relaxed text-navy/85">
              Zoiko M is part of Zoiko Group. The company you contract with is named at checkout, before you pay. Every benefit names
              the company that supplies it.
            </p>
            <div className="mt-4">
              <TextLink href="/our-story">About Zoiko M</TextLink>
            </div>
          </Reveal>
          <Reveal delay={130}>
            <div className="rounded-[1.75rem] bg-navy p-8 text-white">
              <h3 className="font-sans text-xl font-semibold tracking-tight">Planned suppliers in Zoiko Group</h3>
              <p className="mt-1.5 text-sm text-white/80">Proposed, by category. Each one is confirmed before its benefit opens.</p>
              <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {suppliers.map(({ group, names }) => (
                  <div key={group} className="border-t border-white/25 pt-4">
                    <dt className="font-semibold text-coral">{group}</dt>
                    <dd className="mt-1 leading-relaxed">{names}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {promises.map(({ icon: Icon, title, text, link }, i) => (
            <li key={title}>
              <Reveal delay={i * 130} className="group">
                <div aria-hidden className="line-draw h-0.75 bg-navy" style={{ "--i": i } as React.CSSProperties} />
                <Icon
                  aria-hidden
                  strokeWidth={1.6}
                  className="mt-6 size-7.5 text-coral-deep transition-transform duration-500 ease-swift group-hover:scale-110 group-hover:-rotate-8"
                />
                <h3 className="mt-4 font-sans text-[1.35rem] font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 leading-relaxed text-navy/80">{text}</p>
                <div className="mt-3">
                  <TextLink href={link.href}>{link.label}</TextLink>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
