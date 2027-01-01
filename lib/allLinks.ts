import { benefitGroups } from "./benefits";
import { exploreColumns, legalLinks } from "./footer";
import { benefitsMenu, menuSections } from "./megaMenu";
import { joinLink, signInLink, type NavLink } from "./navigation";

const byHref = new Map<string, NavLink>();
for (const { label, href, planned } of [
  ...exploreColumns.flatMap(({ overview, groups }) => [...(overview ? [overview] : []), ...groups.flatMap(({ links }) => links)]), // first, so footer wording wins over shorter menu labels
  ...legalLinks,
  signInLink,
  joinLink,
  ...benefitsMenu.groups,
  ...menuSections.flatMap(({ overview, groups }) => [overview, ...groups.flatMap(({ links }) => links)]),
  { label: "Travel connectivity", href: "/travel-connectivity" }, // the Travel & Mobility photo card
  // Linked from the membership dial and benefit cards on the home page.
  ...benefitGroups.flatMap(({ benefits }) => benefits.map(({ name, href, available }) => ({ label: name, href, planned: !available }))),
] as NavLink[]) {
  if (!href.startsWith("/")) continue;
  const known = byHref.get(href);
  byHref.set(href, known ?? { label, href, planned });
}

/** Every page once, sorted A to Z. Used by search and the placeholder pages. */
export const allLinks: NavLink[] = [...byHref.values()].sort((a, b) => a.label.localeCompare(b.label, "en"));
