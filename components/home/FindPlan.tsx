import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import StatusTag from "@/components/ui/StatusTag";
import { money, PLUS_FEE } from "@/lib/pricing";

const photos = ["gallery-coffee-shop", "gallery-airport", "gallery-movie-night", "gallery-smiling-at-phone"];

/** Photo strip drifts sideways in a loop; the second set of photos makes the loop seamless. */
export default function FindPlan() {
  return (
    <section aria-labelledby="find-plan-title" className="on-dark overflow-hidden bg-navy py-20 text-white md:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,43fr)_minmax(0,57fr)] lg:gap-0">
        <Reveal className="px-[clamp(1.25rem,5.5vw,5rem)] lg:pr-10 min-[90rem]:pl-[calc((100vw-90rem)/2+5rem)]">
          <h2 id="find-plan-title" className="section-title">
            Find the plan that fits
          </h2>
          <p className="mt-4 text-lg text-white/90">Compare prices, benefits and limits side by side.</p>
          <ButtonLink href="/compare-plans" variant="coralOnDark" arrow={false} className="mt-7">
            See plans and prices
          </ButtonLink>
          <p className="mt-5 text-sm leading-7 text-white/80">
            Paid plans from {money(PLUS_FEE)} a month, plus tax. <StatusTag tone="proposedOnDark">Proposed</StatusTag> Renews monthly
            until you cancel.
          </p>
        </Reveal>

        <Reveal plain className="pl-5 md:pl-[5.5vw] lg:pl-0">
          <div aria-hidden className="gallery overflow-hidden rounded-l-[1.75rem]">
            <div className="gallery-track flex w-max">
              {[...photos, ...photos].map((photo, i) => (
                <div key={i} className="mr-2 h-58 w-52 shrink-0 overflow-hidden">
                  <Image
                    src={`/home/${photo}.png`}
                    alt=""
                    width={208}
                    height={232}
                    className="size-full object-cover transition-transform duration-700 ease-swift hover:scale-108"
                  />
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden className="coral-bar mt-4 ml-[29%] h-20 rounded-l-[1.25rem] bg-coral" />
        </Reveal>
      </div>
    </section>
  );
}
