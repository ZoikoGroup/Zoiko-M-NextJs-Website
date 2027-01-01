/** Shared link type and the single links used across the site. Menus are in megaMenu.ts, footer columns in footer.ts. */

export type NavLink = { label: string; href: string; planned?: boolean };

const link = (label: string, slug: string): NavLink => ({ label, href: `/${slug}` });

export const ZOIKO_GROUP_URL = "https://zoikogroup.com";

export const signInLink = link("Sign in", "sign-in");
export const joinLink = link("Join Zoiko M", "join");
export const exploreLink = link("Explore membership", "compare-plans");
