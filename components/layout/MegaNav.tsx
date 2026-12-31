import { mainMenus } from "@/lib/megaMenu";
import BenefitsMenu from "./BenefitsMenu";
import { MenuPanel, MenuTrigger } from "./HeaderMenus";
import MegaMenuContent from "./MegaPanel";

/** Main navigation. Every item opens a full-width menu. */
export default function MegaNav() {
  return (
    <nav aria-label="Main" className="hidden xl:block">
      <ul className="flex gap-1.5 min-[1360px]:gap-3.5 min-[1440px]:gap-4">
        {mainMenus.map((menu) => (
          <li key={menu.label}>
            <MenuTrigger
              id={menu.label.toLowerCase().replace(/\W+/g, "-")}
              className="relative h-20 gap-1 text-[0.8125rem] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:z-10 after:h-1 after:scale-x-0 after:rounded-t-full after:bg-coral after:transition-transform after:duration-400 after:ease-swift hover:text-coral-deep aria-expanded:text-coral-deep aria-expanded:after:scale-x-100 min-[1440px]:text-sm"
            >
              {menu.label}
            </MenuTrigger>
            <MenuPanel id={menu.label.toLowerCase().replace(/\W+/g, "-")}>
              {"groups" in menu ? <BenefitsMenu /> : <MegaMenuContent menu={menu} />}
            </MenuPanel>
          </li>
        ))}
      </ul>
    </nav>
  );
}
