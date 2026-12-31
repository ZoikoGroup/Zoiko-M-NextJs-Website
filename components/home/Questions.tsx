"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import { money, PLUS_FEE } from "@/lib/pricing";

/** The first two answers are approved copy. The rest are drafts built from facts stated elsewhere on this page. */
const questions = [
  {
    question: "What is Zoiko M?",
    answer:
      "Zoiko M is a membership from Zoiko Group. It gives members benefits on everyday services and shows each month what they paid and saved. Benefits depend on your country and plan.",
  },
  {
    question: "What benefits does Zoiko M. plan to offer?",
    answer:
      "Zoiko M. plans to offer benefits on groceries, gas, rides, mobile plans and home internet. Participating businesses and available benefits will vary by location and membership plan.",
  },
  {
    question: "Is Zoiko M a phone company?",
    answer:
      "No. Zoiko M is a membership. Mobile connectivity is one of its benefits, and every benefit names the company that supplies it.",
  },
  {
    question: "How much does it cost?",
    answer: `Essential is proposed at $0 a month. Plus is proposed at ${money(PLUS_FEE)} a month, plus tax. You see the full amount, with tax, before you pay.`,
  },
  {
    question: "How do I cancel?",
    answer: "Cancel online, in no more steps than it took to join. Plus renews monthly until you cancel. Essential does not renew.",
  },
  {
    question: "How are savings worked out?",
    answer:
      "Your statement sets each verified saving against your membership fee and tax. If a benefit has no proven reference price, it is not counted. If you paid more than you saved, the statement says so.",
  },
  {
    question: "Which benefits can I use where I live?",
    answer:
      "In the United States, mobile connectivity, international connectivity, entertainment and media, and shopping are listed as available. Other benefits are planned. Benefits vary by plan and location.",
  },
];

export default function Questions() {
  const [open, setOpen] = useState(0);

  return (
    <section aria-labelledby="questions-title" className="border-t border-navy/12 bg-white py-20 md:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.75fr]">
        <Reveal>
          <h2 id="questions-title" className="section-title text-[2.5rem]!">
            Questions
            <br /> people ask first
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="border-t border-navy/15">
            {questions.map(({ question, answer }, i) => {
              const expanded = open === i;
              return (
                <div key={question} className="border-b border-navy/15">
                  <h3 className="font-sans">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`answer-${i}`}
                      onClick={() => setOpen(expanded ? -1 : i)}
                      className="group flex w-full items-center justify-between gap-6 py-4 text-left text-lg font-semibold transition-colors duration-200 hover:text-coral-deep"
                    >
                      {question}
                      <span className="grid size-10.5 shrink-0 place-items-center rounded-full bg-blush text-coral-deep transition-colors duration-300 group-hover:bg-coral group-hover:text-navy">
                        <ChevronDown aria-hidden className={`size-5 transition-transform duration-400 ease-swift ${expanded ? "-rotate-180" : ""}`} />
                      </span>
                    </button>
                  </h3>
                  <div id={`answer-${i}`} className="collapse-y" data-open={expanded} inert={!expanded}>
                    <div>
                      <p className="max-w-[42rem] pt-1 pb-7 leading-relaxed text-navy/80">{answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6">
            <TextLink href="/help-center">More help</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
