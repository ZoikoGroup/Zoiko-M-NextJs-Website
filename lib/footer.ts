import {
  BriefcaseBusiness,
  Building2,
  Calculator,
  CircleHelp,
  Compass,
  CreditCard,
  Gift,
  Handshake,
  HeartPulse,
  Plane,
  ShoppingBag,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { benefitsMenu } from "./megaMenu";
import { signInLink, type NavLink } from "./navigation";

/** Footer link columns. The Benefits row reuses the header's Benefits menu, so the two always match. */

/** Opens the header search instead of a page. */
export const SEARCH_HREF = "#search";

export type FooterColumn = {
  title: string;
  icon: LucideIcon;
  overview?: NavLink;
  groups: { title?: string; links: NavLink[] }[];
};

const link = (label: string, slug: string): NavLink => ({ label, href: `/${slug}` });

const { groups, partners } = benefitsMenu;

export const benefitColumns: FooterColumn[] = [
  ...groups.map(({ label, icon, items }) => ({ title: label, icon, groups: [{ links: items }] })),
  {
    title: partners.title,
    icon: partners.icon,
    groups: [{ links: [partners.all, ...partners.groups.flatMap(({ links }) => links)] }],
  },
];

/** Two rows of six. */
export const exploreColumns: FooterColumn[] = [
  {
    title: "Membership",
    icon: CreditCard,
    overview: link("Compare membership plans", "compare-plans"),
    groups: [
      {
        title: "Membership plans",
        links: [
          link("Essential", "essential"),
          link("Plus", "plus"),
          { ...link("Premium", "premium"), planned: true },
          { ...link("Elite", "elite"), planned: true },
        ],
      },
      {
        title: "Personal membership options",
        links: [link("Household", "household-membership"), link("Student", "student-membership")],
      },
      {
        title: "Getting started",
        links: [link("How membership works", "how-it-works"), link("Using benefits", "using-benefits")],
      },
    ],
  },
  {
    title: "Lifestyle",
    icon: HeartPulse,
    overview: link("Explore lifestyle", "lifestyle"),
    groups: [
      {
        title: "Curated guides",
        links: [
          link("Lifestyle guides", "lifestyle-guides"),
          link("Everyday living", "everyday-living"),
          link("Family life", "family-life"),
          link("Healthy living", "healthy-living"),
          link("Work from anywhere", "work-from-anywhere"),
        ],
      },
    ],
  },
  {
    title: "Shop & Offers",
    icon: ShoppingBag,
    overview: link("Explore all offers", "shop-offers"),
    groups: [
      {
        title: "Shop",
        links: [
          link("Shop by category", "shop-by-category"),
          link("Shop by brand", "shop-by-brand"),
          link("Partner stores", "partner-stores"),
          link("Featured products", "featured-products"),
        ],
      },
      {
        title: "Member offers",
        links: [
          link("Latest offers", "latest-offers"),
          link("Member-only prices", "member-only-prices"),
          link("Seasonal offers", "seasonal-offers"),
          link("Local offers", "local-offers"),
        ],
      },
    ],
  },
  {
    title: "Travel & Mobility",
    icon: Plane,
    overview: link("Explore travel & mobility", "travel-mobility"),
    groups: [
      {
        title: "Plan your journey",
        links: [
          link("Trip planning guides", "trip-planning-guides"),
          link("Destination guides", "destination-guides"),
          link("Travel offers", "travel-offers"),
          link("Travel partner offers", "travel-partner-offers"),
        ],
      },
      {
        title: "Travel resources",
        links: [link("Membership passport", "membership-passport"), link("Travel support", "travel-support")],
      },
    ],
  },
  {
    title: "Rewards",
    icon: Gift,
    overview: link("Rewards overview", "rewards"),
    groups: [
      {
        title: "Earn",
        links: [
          link("How rewards work", "how-rewards-work"),
          link("Reward points", "reward-points"),
          link("Cashback", "cashback"),
          link("Referral rewards", "referral-rewards"),
          link("Partner-funded rewards", "partner-funded-rewards"),
        ],
      },
      {
        title: "Use rewards",
        links: [link("Rewards catalog", "rewards-catalog"), link("Redeem rewards", "redeem-rewards")],
      },
    ],
  },
  {
    title: "Savings",
    icon: Calculator,
    overview: link("Savings overview & statement", "savings-overview"),
    groups: [
      {
        title: "Calculate and understand",
        links: [link("Savings calculator", "savings-calculator"), link("How we calculate savings", "how-we-calculate-savings")],
      },
    ],
  },
  {
    title: "Discover",
    icon: Compass,
    overview: link("Discover the ecosystem", "zoiko-ecosystem"),
    groups: [
      {
        title: "Explore the brands",
        links: [link("Zoiko brand directory", "zoiko-brand-directory"), link("Featured brands", "featured-brands")],
      },
      {
        title: "News & insights",
        links: [link("What’s new", "whats-new"), link("News & insights", "news-insights")],
      },
    ],
  },
  {
    title: "More",
    icon: Building2,
    overview: link("About Zoiko M.", "about-zoiko-m"),
    groups: [
      {
        title: "Company",
        links: [
          link("Our story", "our-story"),
          link("Vision, mission & values", "vision-mission-values"),
          link("Trust & security", "trust-security"),
        ],
      },
    ],
  },
  {
    title: "For Businesses",
    icon: BriefcaseBusiness,
    overview: link("Business membership overview", "for-businesses"),
    groups: [
      {
        title: "Business membership",
        links: [
          link("Corporate membership", "corporate-membership"),
          link("Employee membership", "employee-membership"),
          link("Sponsored membership", "sponsored-membership"),
        ],
      },
      { title: "Get in touch", links: [link("Business inquiries", "business-inquiries")] },
    ],
  },
  {
    title: "Partner With Us",
    icon: Handshake,
    overview: link("Partner program", "partner-with-us"),
    groups: [
      {
        title: "Partner onboarding",
        links: [link("Become a partner", "become-a-partner"), link("Partner resources", "partner-resources")],
      },
      { title: "Partner access", links: [link("Partner sign in", "partner-sign-in")] },
    ],
  },
  {
    title: "Help & Support",
    icon: CircleHelp,
    overview: link("Help center", "help-center"),
    groups: [
      {
        title: "Support",
        links: [
          link("Membership FAQs", "membership-questions"),
          link("Contact us", "contact-us"),
          link("Service status", "service-status"),
          { label: "Search Zoiko M.", href: SEARCH_HREF },
          link("Launch updates", "launch-updates"),
        ],
      },
    ],
  },
  {
    title: "Member account",
    icon: UserRound,
    overview: signInLink,
    groups: [
      {
        title: "Manage your account",
        links: [
          link("Account home", "account"),
          link("My membership", "my-membership"),
          link("My savings", "my-savings"),
          link("My rewards", "my-rewards"),
          link("Account settings", "account-settings"),
        ],
      },
    ],
  },
];

export const legalLinks: NavLink[] = [
  link("Membership terms", "membership-terms"),
  link("Privacy notice", "privacy-notice"),
  link("Cookie policy", "cookie-policy"),
  link("Cookie settings", "cookie-settings"),
  link("Your privacy choices", "your-privacy-choices"),
  link("Accessibility", "accessibility"),
  link("Cancel membership", "cancel-membership"),
  link("Rewards terms", "rewards-terms"),
  link("Legal notices", "legal-notices"),
];
