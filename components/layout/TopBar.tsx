import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { businessLink, partners, support, ZOIKO_GROUP_URL } from "@/lib/navigation";
import Dropdown from "./Dropdown";
import { TopBarLocale } from "./LocaleMenus";
import MenuGroups from "./MenuGroups";

const item = "h-11 text-[0.9rem] text-white hover:text-coral aria-expanded:text-coral";

export default function TopBar() {
  return (
    <div className="on-dark hidden bg-navy md:block">
      <div className="container-header flex h-11 items-center justify-between">
        <div className="flex items-center gap-7">
          <a href={ZOIKO_GROUP_URL} className={`group inline-flex items-center gap-2 transition-colors duration-200 ${item}`}>
            Part of Zoiko Group
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-300 ease-swift group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <Link href={businessLink.href} className={`inline-flex items-center transition-colors duration-200 ${item}`}>
            {businessLink.label}
          </Link>
          <Dropdown hover label={partners.title} triggerClassName={item} panelClassName="top-full left-0 pt-1">
            <MenuGroups groups={[partners]} />
          </Dropdown>
        </div>
        <div className="flex items-center gap-7">
          <Dropdown
            hover
            label={support.title}
            className="max-lg:hidden"
            triggerClassName={item}
            panelClassName="top-full right-0 pt-1"
          >
            <MenuGroups groups={[support]} />
          </Dropdown>
          <TopBarLocale triggerClassName={item} />
        </div>
      </div>
    </div>
  );
}
