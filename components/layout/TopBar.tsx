import { ArrowUpRight, CircleHelp } from "lucide-react";
import { businessMenu, partnerMenu, supportMenu } from "@/lib/megaMenu";
import { ZOIKO_GROUP_URL } from "@/lib/navigation";
import { MenuPanel, MenuTrigger } from "./HeaderMenus";
import LocaleMenu from "./LocaleMenu";
import MegaMenuContent from "./MegaPanel";

const item = "h-11 gap-1.5 text-[0.9rem] text-white hover:text-coral-soft aria-expanded:text-coral-soft";

export default function TopBar() {
  return (
    <div data-top-bar className="on-dark hidden bg-navy md:block">
      <div className="container-header flex h-11 items-center justify-between">
        <div className="flex items-center gap-5 lg:gap-7">
          <a href={ZOIKO_GROUP_URL} className={`group inline-flex items-center transition-colors duration-200 ${item}`}>
            Part of Zoiko Group
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-300 ease-swift group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <MenuTrigger id="businesses" className={item}>
            {businessMenu.label}
          </MenuTrigger>
          <MenuPanel id="businesses">
            <MegaMenuContent menu={businessMenu} />
          </MenuPanel>
          <MenuTrigger id="partners" className={item}>
            {partnerMenu.label}
          </MenuTrigger>
          <MenuPanel id="partners">
            <MegaMenuContent menu={partnerMenu} />
          </MenuPanel>
        </div>
        <div className="flex items-center gap-5 lg:gap-7">
          <MenuTrigger id="support" className={`max-lg:hidden ${item}`}>
            <CircleHelp aria-hidden className="size-4.5" strokeWidth={1.7} />
            {supportMenu.label}
          </MenuTrigger>
          <MenuPanel id="support">
            <MegaMenuContent menu={supportMenu} />
          </MenuPanel>
          <LocaleMenu triggerClassName={item} />
        </div>
      </div>
    </div>
  );
}
