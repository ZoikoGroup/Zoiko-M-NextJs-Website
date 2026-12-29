import {
  Accessibility,
  Award,
  BriefcaseBusiness,
  CircleX,
  Compass,
  Cookie,
  CreditCard,
  FileText,
  Gift,
  Handshake,
  HeartPulse,
  Info,
  LifeBuoy,
  Lock,
  PiggyBank,
  Plane,
  Scale,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";

/** Top bar and footer links. The main header menus are in megaMenu.ts. */

export type NavLink = { label: string; href: string; planned?: boolean };
export type NavGroup = { title: string; icon: LucideIcon; planned?: boolean; links: NavLink[] };

const link = (label: string, slug: string): NavLink => ({ label, href: `/${slug}` });
const planned = (label: string, slug: string): NavLink => ({ ...link(label, slug), planned: true });

export const ZOIKO_GROUP_URL = "https://zoikogroup.com";

const membership: NavGroup = {
  title: "Membership",
  icon: CreditCard,
  links: [
    link("Compare plans", "compare-plans"),
    link("Essential", "essential"),
    link("Plus", "plus"),
    planned("Premium", "premium"),
    planned("Elite", "elite"),
  ],
};

const benefits: NavGroup = {
  title: "Benefits",
  icon: Gift,
  links: [
    link("All benefits", "all-benefits"),
    link("Connect", "connect"),
    link("Go", "go"),
    link("Live", "live"),
    link("Enjoy", "enjoy"),
    link("Check availability", "check-availability"),
  ],
};

const lifestyle: NavGroup = {
  title: "Lifestyle",
  icon: HeartPulse,
  links: [
    planned("Health & wellness", "health-wellness"),
    planned("Beauty & personal care", "beauty-personal-care"),
    planned("Food & dining", "food-dining"),
    link("Entertainment", "entertainment"),
    planned("Digital lifestyle", "digital-lifestyle"),
  ],
};

const shop: NavGroup = {
  title: "Shop & Offers",
  icon: ShoppingBag,
  planned: true,
  links: [
    link("Shop by category", "shop-by-category"),
    link("Shop by brand", "shop-by-brand"),
    link("Partner stores", "partner-stores"),
    link("Latest offers", "latest-offers"),
    link("Local offers", "local-offers"),
  ],
};

const travel: NavGroup = {
  title: "Travel & Mobility",
  icon: Plane,
  links: [
    planned("Accommodation & stays", "accommodation-stays"),
    link("International eSIM", "international-esim"),
    link("Travel connectivity", "travel-connectivity"),
    planned("Rides & transportation", "rides-transportation"),
  ],
};

const rewards: NavGroup = {
  title: "Rewards",
  icon: Award,
  planned: true,
  links: [
    link("How rewards work", "how-rewards-work"),
    link("Reward points", "reward-points"),
    link("Cashback", "cashback"),
    link("Referral rewards", "referral-rewards"),
    link("Redeem rewards", "redeem-rewards"),
  ],
};

const savings: NavGroup = {
  title: "Savings",
  icon: PiggyBank,
  links: [
    link("Savings overview", "savings-overview"),
    link("Savings calculator", "savings-calculator"),
    link("Monthly savings statement", "monthly-savings-statement"),
    link("How we calculate savings", "how-we-calculate-savings"),
    link("My savings", "my-savings"),
  ],
};

const discover: NavGroup = {
  title: "Discover",
  icon: Compass,
  links: [
    link("Explore the Zoiko ecosystem", "zoiko-ecosystem"),
    link("What’s new", "whats-new"),
    planned("Featured brands", "featured-brands"),
    planned("Lifestyle guides", "lifestyle-guides"),
    link("Global availability", "global-availability"),
  ],
};

const more: NavGroup = {
  title: "More",
  icon: Info,
  links: [
    link("Our story", "our-story"),
    link("Our global presence", "our-global-presence"),
    link("How it works", "how-it-works"),
    link("Trust & security", "trust-security"),
    link("Accessibility", "accessibility"),
  ],
};

const businesses: NavGroup = {
  title: "For Businesses",
  icon: BriefcaseBusiness,
  planned: true,
  links: [
    link("Corporate membership", "corporate-membership"),
    link("Employee membership", "employee-membership"),
    link("Sponsored membership", "sponsored-membership"),
  ],
};

export const partners: NavGroup = {
  title: "Partner With Us",
  icon: Handshake,
  links: [link("Become a partner", "become-a-partner"), link("Merchant partnerships", "merchant-partnerships")],
};

export const support: NavGroup = {
  title: "Help & Support",
  icon: LifeBuoy,
  links: [
    link("Help center", "help-center"),
    link("Contact us", "contact-us"),
    link("Membership questions", "membership-questions"),
    link("Cancel membership", "cancel-membership"),
  ],
};

export const footerGroups: NavGroup[] = [
  membership,
  benefits,
  lifestyle,
  shop,
  travel,
  rewards,
  savings,
  discover,
  more,
  businesses,
  partners,
  support,
];

export const legalLinks: (NavLink & { icon: LucideIcon })[] = [
  { ...link("Membership terms", "membership-terms"), icon: FileText },
  { ...link("Privacy notice", "privacy-notice"), icon: Lock },
  { ...link("Cookie policy", "cookie-policy"), icon: Cookie },
  { ...link("Cookie settings", "cookie-settings"), icon: SlidersHorizontal },
  { ...link("Your privacy choices", "your-privacy-choices"), icon: ShieldCheck },
  { ...link("Accessibility", "accessibility"), icon: Accessibility },
  { ...link("Cancel membership", "cancel-membership"), icon: CircleX },
  { ...link("Legal notices", "legal-notices"), icon: Scale },
];

export const businessLink = link("For Businesses", "for-businesses");
export const signInLink = link("Sign in", "sign-in");
export const joinLink = link("Join Zoiko M", "join");
export const exploreLink = link("Explore membership", "compare-plans");
