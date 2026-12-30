import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PlannedBadge from "@/components/ui/PlannedBadge";
import type { MegaColumn, MegaItem, MegaMenu } from "@/lib/megaMenu";

export const tileClass =
  "grid size-10 shrink-0 place-items-center rounded-[10px] bg-blush text-coral-deep transition duration-300 ease-swift group-hover/item:scale-105 group-hover/item:bg-coral group-hover/item:text-navy";

function ItemText({ label, description, planned, href }: MegaItem) {
  return (
    <span className="min-w-0">
      <span
        className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.9375rem] leading-snug ${
          href ? "font-semibold transition-colors duration-200 group-hover/item:text-coral-deep" : "font-medium text-navy/70"
        }`}
      >
        {label}
        {planned && <PlannedBadge tone="soft" />}
      </span>
      {description && <span className="block text-sm leading-snug text-navy/70">{description}</span>}
    </span>
  );
}

export function MegaItemRow(item: MegaItem) {
  const { href, icon: Icon, description } = item;
  const row = `flex gap-3 rounded-xl p-1.5 ${description ? "min-h-[3.375rem] items-center" : "items-start"}`;
  if (!href) {
    return (
      <div className={row}>
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#edf1f4] text-navy/60">
          <Icon aria-hidden className="size-5" strokeWidth={1.7} />
        </span>
        <ItemText {...item} />
      </div>
    );
  }
  return (
    <Link href={href} prefetch={false} className={`group/item ${row}`}>
      <span className={tileClass}>
        <Icon aria-hidden className="size-5" strokeWidth={1.7} />
      </span>
      <ItemText {...item} />
    </Link>
  );
}

export function MegaColumns({ columns, children }: { columns: MegaColumn[]; children?: React.ReactNode }) {
  const count = columns.length + (children ? 1 : 0);
  return (
    <div className="mt-4 grid gap-x-1" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
      {children}
      {columns.map(({ title, items }, c) => (
        <div key={title ?? c}>
          <p className="mb-1.5 min-h-6 px-1.5 font-heading font-bold">{title}</p>
          <ul className={items.length > 4 ? "space-y-1" : "space-y-3.5"}>
            {items.map((item, i) => (
              <li key={item.label} className="mega-item" style={{ "--i": c + i } as React.CSSProperties}>
                <MegaItemRow {...item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function MegaOverview({ overview, before }: { overview: MegaMenu["overview"]; before?: React.ReactNode }) {
  const { label, href, icon: Icon, description } = overview;
  return (
    <div className="flex min-h-13 items-center gap-4 border-b border-navy/12 pb-3">
      {before}
      <Link href={href} prefetch={false} className="group/overview flex items-center gap-2.5 font-heading text-xl font-bold text-coral-deep">
        <Icon aria-hidden className="size-5.5" strokeWidth={1.9} />
        {label}
        <ArrowRight aria-hidden className="ml-1 size-4.5 transition-transform duration-300 ease-swift group-hover/overview:translate-x-1.5" />
      </Link>
      <p className="text-[0.95rem] text-navy/70">{description}</p>
    </div>
  );
}

export function MegaFeature({ feature }: { feature: MegaMenu["feature"] }) {
  const { title, text, image, imageWidth, link } = feature;
  return (
    <Link
      href={link.href}
      prefetch={false}
      style={{ width: imageWidth }}
      className="mega-feature group/feature relative block h-[23.75rem] shrink-0 overflow-hidden rounded-3xl focus-visible:rounded-3xl"
    >
      <Image
        src={image}
        alt=""
        width={imageWidth}
        height={380}
        className="size-full object-cover transition-transform duration-1000 ease-swift group-hover/feature:scale-105"
      />
      <span className="absolute inset-x-3 bottom-3 rounded-2xl bg-navy px-4.5 py-4 text-white">
        <span className="block font-heading text-lg leading-snug font-bold">{title}</span>
        <span className="mt-1 block text-sm leading-snug text-white/85">{text}</span>
        <span className="mt-2.5 flex items-center gap-2 text-[0.95rem] font-semibold text-coral">
          {link.label}
          <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-swift group-hover/feature:translate-x-1.5" />
        </span>
      </span>
    </Link>
  );
}

/** Menu content on the left, photo card on the right. */
export function MegaLayout({ children, feature }: { children: React.ReactNode; feature: MegaMenu["feature"] }) {
  return (
    <div className="container-header flex gap-8 pt-6 pb-8 xl:gap-10">
      <div className="min-w-0 flex-1">{children}</div>
      <MegaFeature feature={feature} />
    </div>
  );
}
