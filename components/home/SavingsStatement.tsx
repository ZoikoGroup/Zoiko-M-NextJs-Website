"use client";

import { Clapperboard, Plane, Smartphone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import ButtonLink from "@/components/ui/ButtonLink";
import { EXAMPLE_TAX, money, PLUS_FEE } from "@/lib/pricing";

const levels = ["Not used", "Light", "Regular"];

/** Demonstration savings in cents for each level. "Light" is assumed to be half of "Regular". */
const benefits = [
  { name: "Mobile plan benefit", icon: Smartphone, color: "bg-coral-deep", savings: [0, 200, 400] },
  { name: "Travel data", icon: Plane, color: "bg-coral", savings: [0, 100, 200], cap: 200 },
  { name: "Entertainment", icon: Clapperboard, color: "bg-coral-soft", savings: [0, 150, 300] },
];

const paid = PLUS_FEE + EXAMPLE_TAX;
const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;

/** Counts smoothly from the previous value to the next one. */
function useCountTo(target: number) {
  const [value, setValue] = useState(target);
  const latest = useRef(target);

  useEffect(() => {
    const from = latest.current;
    if (from === target) return;
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 500;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      latest.current = Math.round(from + (target - from) * (1 - (1 - progress) ** 3));
      setValue(latest.current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

type UsageProps = { usage: number[]; onChange: (usage: number[]) => void };

function UsageForm({ usage, onChange }: UsageProps) {
  return (
    <div className="mt-6 rounded-3xl bg-white p-6">
      <p className="font-semibold">How often would you use each benefit?</p>
      {benefits.map(({ name, icon: Icon }, b) => (
        <fieldset key={name} className="mt-4">
          <legend className="flex items-center gap-2.5 text-[0.95rem] font-semibold">
            <Icon aria-hidden className="size-4.5 text-coral-deep" strokeWidth={1.8} />
            {name}
          </legend>
          <div className="relative mt-2.5 grid grid-cols-3 rounded-xl bg-[#f1f5f7] p-1">
            <span
              aria-hidden
              style={{ translate: `${usage[b] * 100}% 0` }}
              className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-lg bg-coral shadow-md shadow-coral/25 transition-[translate] duration-400 ease-swift"
            />
            {levels.map((level, l) => (
              <label
                key={level}
                className={`relative grid h-11 cursor-pointer place-items-center rounded-lg text-sm font-semibold transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-coral-deep ${
                  usage[b] === l ? "text-navy" : "text-navy/75 hover:text-coral-deep"
                }`}
              >
                <input
                  type="radio"
                  name={`usage-${b}`}
                  checked={usage[b] === l}
                  onChange={() => onChange(usage.map((current, i) => (i === b ? l : current)))}
                  className="sr-only"
                />
                {level}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="mt-6 flex flex-wrap gap-x-6 border-t border-navy/12 pt-4 text-coral-deep">
        {[
          { label: "Try regular use", level: 2 },
          { label: "Try light use", level: 1 },
        ].map(({ label, level }) => (
          <button key={label} type="button" onClick={() => onChange(usage.map(() => level))} className="py-1.5 font-semibold">
            <span className="link-redraw">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Row({ label, note, value, swatch, strong }: { label: string; note?: string; value: string; swatch?: string; strong?: boolean }) {
  return (
    <li className={`flex items-center gap-4 border-b border-navy/12 py-3 ${strong ? "font-semibold" : ""}`}>
      <span aria-hidden className={`size-3 shrink-0 rounded-[3px] ${swatch ?? ""}`} />
      <span className="flex-1 leading-snug">
        {label}
        {note && <span className="block text-sm text-navy/70">{note}</span>}
      </span>
      <span className={`tabular-nums ${value.includes("$") ? "font-semibold" : "text-navy/75"}`}>{value}</span>
    </li>
  );
}

function Statement({ usage }: { usage: number[] }) {
  const saved = benefits.map(({ savings }, b) => savings[usage[b]]);
  const total = saved.reduce((sum, amount) => sum + amount, 0);
  const difference = total - paid;
  const ahead = difference >= 0;
  const scale = Math.max(total, paid);
  const gap = Math.abs(difference) / scale;
  const shown = useCountTo(Math.abs(difference));
  const gapLabel = ahead ? "You are ahead" : "You paid more";
  const headline = ahead ? "Estimated to put you ahead by" : "Estimated to leave you behind by";

  return (
    <div className="rounded-[1.75rem] bg-white p-6 shadow-2xl shadow-navy/15 sm:p-9">
      <h3 className="font-sans text-[1.35rem] font-semibold tracking-tight">Monthly savings statement</h3>
      <p className="mt-1 text-sm text-navy/75">Example for Plus. Demonstration figures, not a typical result.</p>

      <div aria-hidden className="mt-6 grid grid-cols-[4.75rem_1fr] items-center gap-x-4 gap-y-2.5 text-sm font-semibold sm:grid-cols-[5.25rem_1fr]">
        <span>You saved</span>
        <span className="chart-bar flex h-10 overflow-hidden rounded-lg bg-[#f1f5f7]">
          {benefits.map(({ name, color }, b) => (
            <span
              key={name}
              style={{ width: percent(saved[b], scale) }}
              className={`h-full border-white transition-[width] duration-600 ease-swift not-last:border-r-2 ${color}`}
            />
          ))}
        </span>
        <span>You paid</span>
        <span className="chart-bar flex h-10 overflow-hidden rounded-lg bg-[#f1f5f7] [--i:1]">
          <span style={{ width: percent(PLUS_FEE, scale) }} className="h-full bg-navy transition-[width] duration-600 ease-swift" />
          <span style={{ width: percent(EXAMPLE_TAX, scale) }} className="hatch h-full transition-[width] duration-600 ease-swift" />
        </span>
        <span>Difference</span>
        <span className="chart-bar flex h-10 justify-end [--i:2]">
          {gap <= 0.45 && <span className={`mr-3 self-center ${ahead ? "text-coral-deep" : ""}`}>{gapLabel}</span>}
          <span
            style={{ width: percent(gap, 1) }}
            className={`grid h-full place-items-center rounded-lg border-2 border-dashed transition-[width] duration-600 ease-swift ${
              ahead ? "border-coral bg-blush" : "border-navy/60 bg-[#f1f5f7]"
            }`}
          >
            {gap > 0.45 && gapLabel}
          </span>
        </span>
      </div>

      <ul className="mt-5">
        {benefits.map(({ name, color, cap }, b) => (
          <Row key={name} label={name} note={cap ? `Capped at ${money(cap)}` : undefined} value={money(saved[b])} swatch={color} />
        ))}
        <Row label="Partner store offers" note="No proven reference price in this example" value="Not counted" />
        <Row label="Total saved" value={money(total)} strong />
        <Row label="Membership fee" value={`−${money(PLUS_FEE)}`} swatch="bg-navy" />
        <Row label="Tax on the fee" value={`−${money(EXAMPLE_TAX)}`} swatch="hatch" />
      </ul>

      <div
        className={`mt-5 rounded-2xl px-5 py-5 transition-colors duration-500 ${ahead ? "bg-coral text-navy" : "bg-navy text-white"}`}
      >
        <p className="sr-only" role="status">
          {headline} {money(Math.abs(difference))} a month
        </p>
        <p aria-hidden className="flex flex-wrap items-baseline justify-between gap-x-4 text-lg font-semibold">
          {headline}
          <span className="whitespace-nowrap">
            <span className="text-[2.1rem] leading-none tracking-tight tabular-nums">{money(shown)}</span>
            <span className="text-sm"> a month</span>
          </span>
        </p>
        <p className="mt-2.5 text-[0.95rem]">Based on what you told us. Your result depends on what you buy.</p>
      </div>
    </div>
  );
}

export default function SavingsStatement() {
  const [usage, setUsage] = useState(benefits.map(() => 2));

  return (
    <section aria-labelledby="savings-title" className="bg-blush-deep py-20 md:py-20">
      <div className="container-page grid items-start gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <Reveal>
          <h2 id="savings-title" className="section-title">
            See what you paid.
            <br /> See what you saved.
          </h2>
          <p className="mt-5 max-w-[31rem] text-lg leading-relaxed text-navy/85">
            Your statement sets each verified saving against your membership fee. If you paid more than you saved, it says so.
          </p>
          <ButtonLink href="/savings-calculator" variant="outline" arrow={false} className="mt-6 bg-white">
            Estimate my savings
          </ButtonLink>
          <p className="mt-3 text-[0.95rem] text-navy/80">An estimate, not a promise. No account needed.</p>
          <UsageForm usage={usage} onChange={setUsage} />
        </Reveal>
        <Reveal delay={130}>
          <Statement usage={usage} />
          <div className="mt-6 px-1">
            <TextLink href="/how-we-calculate-savings">See how we worked this out</TextLink>
            <p className="mt-1 text-sm text-navy/75">Worked out on December 28, 2026. It expires when a price or rule changes.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
