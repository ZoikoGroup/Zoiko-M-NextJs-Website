import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Logo from "@/components/ui/Logo";
import { joinLink, signInLink } from "@/lib/navigation";
import HeaderMenus from "./HeaderMenus";
import MegaNav from "./MegaNav";
import MobileMenu from "./MobileMenu";
import SearchMenu from "./SearchMenu";
import TopBar from "./TopBar";

/** The negative offset lets the top bar scroll away while the main row stays pinned. */
export default function Header() {
  return (
    <HeaderMenus className="sticky top-0 z-50 shadow-[0_1px_0_rgb(23_29_53/0.08)] md:-top-11">
      <TopBar />
      <div className="bg-white">
        <div className="container-header flex h-18 items-center justify-between gap-4 xl:h-20">
          <Link href="/" aria-label="Zoiko M home" className="shrink-0">
            <Logo />
          </Link>

          <MegaNav />

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <SearchMenu />
            <span aria-hidden className="hidden h-7 w-px bg-navy/12 sm:block" />
            <Link href={signInLink.href} className="hidden font-semibold whitespace-nowrap xl:text-sm transition-colors duration-200 hover:text-coral-deep sm:block">
              <span className="link-draw">{signInLink.label}</span>
            </Link>
            <ButtonLink href={joinLink.href} variant="navyOnLight" arrow={false} className="max-sm:hidden xl:h-11 xl:px-5 xl:text-sm">
              {joinLink.label}.
            </ButtonLink>
            <MobileMenu />
          </div>
        </div>
      </div>
    </HeaderMenus>
  );
}
