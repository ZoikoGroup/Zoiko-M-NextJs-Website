import { ArrowRight } from "lucide-react";
import Link from "next/link";
import PlannedBadge from "@/components/ui/PlannedBadge";
import type { NavGroup } from "@/lib/navigation";

/** White card inside a header dropdown: one column per group. */
export default function MenuGroups({ groups }: { groups: NavGroup[] }) {
  return (
    <div className="flex gap-2 rounded-2xl bg-white p-4 text-navy shadow-2xl ring-1 shadow-navy/20 ring-navy/8">
      {groups.map(({ title, icon: Icon, planned, links }) => (
        <div key={title} className="w-72">
          <p className="flex items-center gap-3 px-3 pt-2 pb-3 font-heading text-lg font-bold">
            <span className="grid size-9 place-items-center rounded-[10px] bg-navy text-coral">
              <Icon aria-hidden className="size-5" strokeWidth={1.8} />
            </span>
            {title}
            {planned && <PlannedBadge tone="soft" />}
          </p>
          <ul>
            {links.map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: `${i * 35}ms` }}
                className="-translate-x-2 opacity-0 transition duration-400 ease-swift group-data-[open=true]/panel:translate-x-0 group-data-[open=true]/panel:opacity-100"
              >
                <Link
                  href={item.href}
                  prefetch={false}
                  className="group/item flex items-center gap-2 rounded-xl px-3 py-2.5 text-[0.95rem] transition-colors duration-200 hover:bg-coral/8 hover:text-coral-deep"
                >
                  {item.label}
                  {item.planned && <PlannedBadge tone="soft" />}
                  <ArrowRight
                    aria-hidden
                    className="ml-auto size-4 -translate-x-2 opacity-0 transition duration-300 ease-swift group-hover/item:translate-x-0 group-hover/item:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
