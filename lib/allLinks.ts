import { megaMenus, savingsMenu } from "./megaMenu";
import { businessLink, footerGroups, joinLink, legalLinks, signInLink, type NavLink } from "./navigation";

const menuLinks: NavLink[] = [...megaMenus, savingsMenu].flatMap(({ overview, columns }) => [
  { label: overview.label, href: overview.href },
  ...columns.flatMap(({ items }) =>
    items.flatMap(({ label, href, planned }) => (href ? [{ label, href, planned }] : [])),
  ),
]);

const byHref = new Map<string, NavLink>();
for (const { label, href, planned } of [
  ...footerGroups.flatMap((group) => group.links), // first, so footer wording wins over shorter menu labels
  ...legalLinks,
  businessLink,
  signInLink,
  joinLink,
  ...menuLinks,
]) {
  const known = byHref.get(href);
  byHref.set(href, { label: known?.label ?? label, href, planned: known?.planned || planned });
}

/** Every page once, sorted A to Z. Used by search, the full directory and the placeholder pages. */
export const allLinks: NavLink[] = [...byHref.values()].sort((a, b) => a.label.localeCompare(b.label, "en"));
