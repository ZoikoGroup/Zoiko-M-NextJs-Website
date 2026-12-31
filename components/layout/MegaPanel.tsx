import { ArrowRight, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PlannedBadge from "@/components/ui/PlannedBadge";
import type { MegaFeature, MegaItem, MegaMenu } from "@/lib/megaMenu";
import type { NavLink } from "@/lib/navigation";
import { SocialChannels } from "./SocialLinks";

export const tileClass =
  "grid size-10 shrink-0 place-items-center rounded-[10px] bg-blush text-coral-deep transition duration-300 ease-swift group-hover/item:scale-105 group-hover/item:bg-coral group-hover/item:text-navy";

export function MegaItems({ items, start = 0, dense = false }: { items: MegaItem[]; start?: number; dense?: boolean }) {
  return (
    <ul className={dense ? "space-y-0.5" : "space-y-2"}>
      {items.map(({ label, href, icon: Icon, planned }, i) => (
        <li key={label} className="mega-item" style={{ "--i": start + i } as React.CSSProperties}>
          <Link href={href} prefetch={false} className="group/item flex items-center gap-3 rounded-xl p-1.5">
            <span className={tileClass}>
              <Icon aria-hidden className="size-5" strokeWidth={1.7} />
            </span>
            <span className="flex flex-wrap items-center gap-x-2 text-[0.9375rem] leading-snug font-semibold transition-colors duration-200 group-hover/item:text-coral-deep">
              {label}
              {planned && <PlannedBadge tone="soft" />}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function MegaHeading({ icon: Icon, label, href, description }: { icon: LucideIcon; label: string; href?: string; description: string }) {
  const title = "flex items-center gap-2.5 font-heading text-xl font-bold text-coral-deep lg:text-[1.375rem]";
  const icon = <Icon aria-hidden className="size-6" strokeWidth={1.9} />;
  return (
    <div className="flex min-h-13 flex-wrap items-center gap-x-4 gap-y-1 border-b border-navy/12 pb-3.5">
      {href ? (
        <Link href={href} prefetch={false} className={`group/overview ${title}`}>
          {icon}
          {label}
          <ArrowRight aria-hidden className="ml-1 size-4.5 transition-transform duration-300 ease-swift group-hover/overview:translate-x-1.5" />
        </Link>
      ) : (
        <p className={title}>
          {icon}
          {label}
        </p>
      )}
      <p className="text-[0.95rem] text-navy/70">{description}</p>
    </div>
  );
}

/** Small arrow link used along the bottom of a menu. */
export function MegaLink({ label, href, className = "text-coral-deep" }: NavLink & { className?: string }) {
  return (
    <Link href={href} prefetch={false} className={`group/link inline-flex items-center gap-2 py-1.5 text-sm font-semibold ${className}`}>
      <span className="link-draw">{label}</span>
      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-swift group-hover/link:translate-x-1" />
    </Link>
  );
}

function Feature({ feature }: { feature: MegaFeature }) {
  const { title, text, image, link } = feature;
  return (
    <Link
      href={link.href}
      prefetch={false}
      className="mega-feature group/feature relative hidden min-h-[22.5rem] w-[21rem] shrink-0 overflow-hidden rounded-3xl focus-visible:rounded-3xl lg:block xl:w-[25rem]"
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="400px"
        className="object-cover transition-transform duration-1000 ease-swift group-hover/feature:scale-105"
      />
      <span className="absolute inset-x-3 bottom-3 rounded-2xl bg-navy/95 px-4.5 py-4 text-white">
        <span className="block font-heading text-lg leading-snug font-bold">{title}</span>
        <span className="mt-1 block text-sm leading-snug text-white/85">{text}</span>
        <span className="mt-2.5 flex items-center gap-2 text-[0.95rem] font-semibold text-coral-soft">
          {link.label}
          <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-swift group-hover/feature:translate-x-1.5" />
        </span>
      </span>
    </Link>
  );
}

/** Menu content on the left, photo card on the right. */
export function MegaLayout({ children, feature }: { children: React.ReactNode; feature: MegaFeature }) {
  return (
    <div className="container-header flex gap-8 pt-6 pb-8 xl:gap-10">
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      <Feature feature={feature} />
    </div>
  );
}

/** The standard menu: heading, columns of links, a row of shortcuts and a photo. */
export default function MegaMenuContent({ menu }: { menu: MegaMenu }) {
  const { overview, columns, channels, links, feature } = menu;
  const dense = columns.some((groups) => groups.length > 1) || channels;
  return (
    <MegaLayout feature={feature}>
      <MegaHeading {...overview} />
      <div className="mt-4 mb-4 grid flex-1 grid-cols-2 content-start gap-x-6">
        {columns.map((groups, c) => (
          <div key={c}>
            {groups.map(({ title, items }, g) => (
              <div key={title || g} className={g ? "mt-3" : ""}>
                <p className="mb-1.5 min-h-6 px-1.5 font-heading font-bold">{title}</p>
                <MegaItems items={items} start={c + g * 4} dense={dense} />
              </div>
            ))}
          </div>
        ))}
      </div>
      {channels && (
        <div className="border-t border-navy/12 px-1.5 pt-3.5 pb-4">
          <p className="mb-2.5 font-heading font-bold">Official channels</p>
          <SocialChannels />
        </div>
      )}
      {links.length > 0 && (
        <div className="flex flex-wrap gap-x-8 border-t border-navy/12 pt-2.5">
          {links.map((link) => (
            <MegaLink key={link.href} {...link} />
          ))}
        </div>
      )}
    </MegaLayout>
  );
}
