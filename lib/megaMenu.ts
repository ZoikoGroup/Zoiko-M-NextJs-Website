import {
  Accessibility,
  BadgePercent,
  BookOpen,
  BookOpenText,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CalendarHeart,
  CircleHelp,
  CircleX,
  Coins,
  Compass,
  Cookie,
  CreditCard,
  Crown,
  FileText,
  FolderOpen,
  Gem,
  Gift,
  Globe,
  GraduationCap,
  HandCoins,
  Handshake,
  HeartPulse,
  IdCard,
  Info,
  LayoutGrid,
  Library,
  LifeBuoy,
  Lock,
  LogIn,
  Luggage,
  Mail,
  Map as MapIcon,
  MapPin,
  MonitorSmartphone,
  Newspaper,
  PackageCheck,
  PartyPopper,
  PiggyBank,
  Plane,
  ReceiptText,
  Route,
  Scale,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  Star,
  Store,
  Tag,
  Tags,
  Ticket,
  TicketPercent,
  UserRound,
  Users,
  Utensils,
  Wallet,
  Waypoints,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { ZOIKO_GROUP_URL, type NavLink } from "./navigation";

/** Content of the full-width header menus. The Benefits menu has its own layout, further down. */

export type MegaItem = NavLink & { icon: LucideIcon };
export type MegaGroup = { title: string; items: MegaItem[] };
export type MegaFeature = { title: string; text: string; image: string; link: NavLink };
export type MegaMenu = {
  label: string;
  overview: NavLink & { icon: LucideIcon; description: string };
  /** Each column can stack several titled groups. */
  columns: MegaGroup[][];
  /** Show the social media icons under the columns. */
  channels?: boolean;
  links: NavLink[];
  feature: MegaFeature;
};

const item = (label: string, href: string, icon: LucideIcon): MegaItem => ({ label, href, icon });
const planned = (label: string, href: string, icon: LucideIcon): MegaItem => ({ label, href, icon, planned: true });
const link = (label: string, href: string): NavLink => ({ label, href });

const checkAvailability = link("Check availability", "/check-availability");
const comparePlans = link("Compare membership plans", "/compare-plans");
const allBenefits = link("Explore all benefits", "/all-benefits");
const partnerDirectory = link("Partner directory", "/partner-directory");
const helpCenter = link("Help center", "/help-center");

const needAHand = (image: string): MegaFeature => ({
  title: "Need a hand?",
  text: "Get help, contact us or cancel online.",
  image,
  link: link("Go to the help center", "/help-center"),
});

export const membershipMenu: MegaMenu = {
  label: "Membership",
  overview: { ...comparePlans, icon: LayoutGrid, description: "Compare plans and choose the membership option that fits your needs." },
  columns: [
    [
      {
        title: "Membership plans",
        items: [
          item("Essential", "/essential", Sprout),
          item("Plus", "/plus", Star),
          planned("Premium", "/premium", Gem),
          planned("Elite", "/elite", Crown),
        ],
      },
    ],
    [
      {
        title: "Member types",
        items: [
          item("Student", "/student-membership", GraduationCap),
          item("Corporate", "/corporate-membership", Building2),
        ],
      },
      {
        title: "Getting started",
        items: [
          item("How membership works", "/how-it-works", IdCard),
          item("Using benefits", "/using-benefits", TicketPercent),
        ],
      },
    ],
  ],
  links: [checkAvailability, link("Business membership overview", "/for-businesses")],
  feature: {
    title: "One membership for everyday life",
    text: "See the price, tax and renewal date before you pay.",
    image: "/dropdown/membership-menu.png",
    link: link("Compare plans", "/compare-plans"),
  },
};

const lifestyleMenu: MegaMenu = {
  label: "Lifestyle",
  overview: {
    label: "Explore lifestyle",
    href: "/lifestyle",
    icon: HeartPulse,
    description: "Explore curated guides for everyday life, family, health and work.",
  },
  columns: [
    [
      {
        title: "Curated guides",
        items: [
          item("Lifestyle guide", "/lifestyle-guides", BookOpenText),
          item("Everyday living", "/everyday-living", Sparkles),
          item("Healthy living", "/healthy-living", Utensils),
          item("Family life", "/family-life", Users),
          item("Work from anywhere", "/work-from-anywhere", MonitorSmartphone),
        ],
      },
    ],
  ],
  links: [allBenefits, checkAvailability],
  feature: {
    title: "For the life you already have",
    text: "Food, health, entertainment and time off.",
    image: "/dropdown/lifestyle-menu.png",
    link: link("Explore lifestyle", "/lifestyle"),
  },
};

const shopMenu: MegaMenu = {
  label: "Shop & Offers",
  overview: {
    label: "Explore all offers",
    href: "/shop-offers",
    icon: ShoppingBag,
    description: "Find member offers by product, brand, store and location.",
  },
  columns: [
    [
      {
        title: "Shopping",
        items: [
          item("Shop by category", "/shop-by-category", LayoutGrid),
          item("Shop by brand", "/shop-by-brand", Tag),
          item("Partner stores", "/partner-stores", Store),
          item("Featured products", "/featured-products", PackageCheck),
        ],
      },
    ],
    [
      {
        title: "Member offers",
        items: [
          item("Latest offers", "/latest-offers", BadgePercent),
          item("Member-only prices", "/member-only-prices", Tags),
          item("Seasonal offers", "/seasonal-offers", CalendarHeart),
          item("Local offers", "/local-offers", MapPin),
        ],
      },
    ],
  ],
  links: [partnerDirectory, checkAvailability],
  feature: {
    title: "Offers with the store named",
    text: "Partner stores appear here once they are certified.",
    image: "/dropdown/shop-offers-menu.png",
    link: link("See the shopping benefit", "/shopping-consumer-products"),
  },
};

const travelMenu: MegaMenu = {
  label: "Travel & Mobility",
  overview: {
    label: "Travel & Mobility overview",
    href: "/travel-mobility",
    icon: Luggage,
    description: "Plan a journey, explore travel offers and get the right support.",
  },
  columns: [
    [
      {
        title: "Travel",
        items: [
          item("Trip planning guides", "/trip-planning-guides", Route),
          item("Destination guides", "/destination-guides", MapIcon),
          item("Travel offers", "/travel-offers", Globe),
          item("Travel partner offers", "/travel-partner-offers", Ticket),
        ],
      },
    ],
    [
      {
        title: "Travel resources",
        items: [
          item("Membership Passport", "/membership-passport", IdCard),
          item("Travel support", "/travel-support", LifeBuoy),
        ],
      },
    ],
  ],
  links: [checkAvailability, comparePlans],
  feature: {
    title: "Land ready to go",
    text: "Set up travel data before you leave home.",
    image: "/dropdown/travel-mobility-menu.png",
    link: link("See travel data", "/travel-connectivity"),
  },
};

const rewardsMenu: MegaMenu = {
  label: "Rewards",
  overview: {
    label: "Rewards overview",
    href: "/rewards",
    icon: Gift,
    description: "Understand how eligible rewards are earned and redeemed.",
  },
  columns: [
    [
      {
        title: "Earn",
        items: [
          item("How rewards work", "/how-rewards-work", Info),
          item("Reward points", "/reward-points", Coins),
          item("Cashback", "/cashback", HandCoins),
          item("Referral rewards", "/referral-rewards", PartyPopper),
          item("Partner-funded rewards", "/partner-funded-rewards", UserRound),
        ],
      },
    ],
    [
      {
        title: "Redeem",
        items: [
          item("Redeem rewards", "/redeem-rewards", Gift),
          item("Rewards catalog", "/rewards-catalog", Library),
        ],
      },
    ],
  ],
  links: [link("Rewards terms", "/rewards-terms"), link("My rewards", "/my-rewards")],
  feature: {
    title: "Rewards are planned",
    text: "The rules come first. There are no approved rates to show yet.",
    image: "/dropdown/rewards-menu.png",
    link: link("How rewards work", "/how-rewards-work"),
  },
};

const savingsMenu: MegaMenu = {
  label: "Savings",
  overview: {
    label: "Savings overview",
    href: "/savings-overview",
    icon: PiggyBank,
    description: "What you paid, set against what you saved.",
  },
  columns: [
    [
      {
        title: "Understand value",
        items: [
          item("Savings calculator", "/savings-calculator", Calculator),
          item("Calculate and understand", "/monthly-savings-statement", ReceiptText),
          item("How we calculate savings", "/how-we-calculate-savings", BadgePercent),
        ],
      },
    ],
  ],
  links: [link("My savings", "/my-savings"), comparePlans],
  feature: {
    title: "Is it worth it for you?",
    text: "An estimate, not a promise. No account needed.",
    image: "/dropdown/savings-menu.png",
    link: link("Open the calculator", "/savings-calculator"),
  },
};

const discoverMenu: MegaMenu = {
  label: "Discover",
  overview: {
    label: "Discover the ecosystem",
    href: "/zoiko-ecosystem",
    icon: Compass,
    description: "Explore Zoiko brands, new developments and company news.",
  },
  columns: [
    [
      {
        title: "Zoiko brands",
        items: [
          item("Explore the brands", "/zoiko-brands", Waypoints),
          item("Zoiko brand directory", "/zoiko-brand-directory", Library),
          item("Featured brands", "/featured-brands", Star),
        ],
      },
    ],
    [
      {
        title: "News",
        items: [
          item("News & insights", "/news-insights", Newspaper),
          item("What’s new", "/whats-new", Sparkles),
        ],
      },
    ],
  ],
  links: [partnerDirectory, checkAvailability],
  feature: { ...rewardsMenu.feature, image: "/dropdown/discover-menu.png" },
};

const moreMenu: MegaMenu = {
  label: "More",
  overview: { label: "About Zoiko M", href: "/about-zoiko-m", icon: Info, description: "What we are, and what we are not." },
  columns: [
    [
      {
        title: "About Zoiko M",
        items: [
          item("Our story", "/our-story", BookOpen),
          item("Vision, mission & values", "/vision-mission-values", Waypoints),
          item("Trust & security", "/trust-security", ShieldCheck),
        ],
      },
    ],
    [
      {
        title: "Resources",
        items: [
          item("Country and language", "/country-language", Globe),
          item("Part of Zoiko Group", ZOIKO_GROUP_URL, Building2),
        ],
      },
    ],
  ],
  channels: true,
  links: [helpCenter, link("Contact us", "/contact-us")],
  feature: needAHand("/dropdown/more-menu.png"),
};

export const businessMenu: MegaMenu = {
  label: "For Businesses",
  overview: {
    label: "Business membership overview",
    href: "/for-businesses",
    icon: BriefcaseBusiness,
    description: "Explore business, employee and sponsored membership options.",
  },
  columns: [
    [
      {
        title: "Business membership",
        items: [
          item("Corporate membership", "/corporate-membership", Building2),
          item("Employee membership", "/employee-membership", Users),
          item("Sponsored membership", "/sponsored-membership", ShieldCheck),
        ],
      },
    ],
    [{ title: "Get in touch", items: [item("Business inquiries", "/business-inquiries", Mail)] }],
  ],
  links: [comparePlans],
  feature: needAHand("/dropdown/business-menu.png"),
};

export const partnerMenu: MegaMenu = {
  label: "Partner With Us",
  overview: {
    label: "Partner With Us",
    href: "/partner-with-us",
    icon: Handshake,
    description: "Become a partner, find resources or sign in.",
  },
  columns: [
    [
      {
        title: "Partner onboarding",
        items: [
          item("Become a partner", "/become-a-partner", Handshake),
          item("Partner resources", "/partner-resources", FolderOpen),
        ],
      },
    ],
    [{ title: "Partner access", items: [item("Partner sign in", "/partner-sign-in", LogIn)] }],
  ],
  links: [partnerDirectory],
  feature: needAHand("/dropdown/partners-menu.png"),
};

export const supportMenu: MegaMenu = {
  label: "Help & Support",
  overview: {
    label: "Help & Support",
    href: "/help-support",
    icon: CircleHelp,
    description: "Find membership help, accessible support and essential legal information.",
  },
  columns: [
    [
      {
        title: "Membership help",
        items: [
          item("Help center", "/help-center", LifeBuoy),
          item("Contact us", "/contact-us", Mail),
          item("Membership questions", "/membership-questions", CircleHelp),
          item("How membership works", "/how-it-works", IdCard),
          item("Using benefits", "/using-benefits", TicketPercent),
        ],
      },
      {
        title: "Privacy & cookies",
        items: [
          item("Privacy notice", "/privacy-notice", Lock),
          item("Cookie policy", "/cookie-policy", Cookie),
        ],
      },
    ],
    [
      {
        title: "Membership & accessibility",
        items: [
          item("Cancel membership", "/cancel-membership", CircleX),
          item("Accessibility", "/accessibility", Accessibility),
          item("Membership terms", "/membership-terms", FileText),
          item("Rewards terms", "/rewards-terms", Gift),
          item("Legal notices", "/legal-notices", Scale),
        ],
      },
      {
        title: "", // continues "Privacy & cookies" from the first column
        items: [
          item("Cookie settings", "/cookie-settings", SlidersHorizontal),
          item("Your privacy choices", "/your-privacy-choices", ShieldCheck),
        ],
      },
    ],
  ],
  links: [],
  feature: needAHand("/dropdown/support-menu.png"),
};

export const localeFeature = needAHand("/dropdown/country-language-menu.png");
export const searchFeature = needAHand("/dropdown/search-menu.png");
export const quickLinks: MegaItem[] = [
  { ...allBenefits, icon: Gift },
  { ...comparePlans, icon: LayoutGrid },
  { ...helpCenter, icon: LifeBuoy },
];

/** The Benefits menu: a full catalogue in five columns. `brands` name who supplies a service. */
export type BenefitItem = NavLink & { brands?: string };
const service = (label: string, href: string, brands?: string): BenefitItem => ({ label, href, brands });

export const benefitsMenu = {
  label: "Benefits",
  overview: { ...allBenefits, icon: LayoutGrid, description: "Find the services and offers that matter to you." },
  groups: [
    {
      ...link("Connect", "/connect"),
      icon: Wifi,
      items: [
        service("Mobile plans, SIMs & top-ups", "/mobile-connectivity", "Zoiko Mobile · GoLite · DriverX"),
        service("Travel eSIM & roaming", "/international-esim", "Zoiko Orbit"),
        service("Broadband & home internet", "/broadband-telecom", "Zoiko Broadband · Zoiko Telecom"),
        service("Global numbers & calling", "/global-numbers-calling", "Zoiko Global Number"),
        service("Messaging, calls & meetings", "/messaging-calls-meetings", "Zoiko Sema"),
        service("Wi-Fi & hotspots", "/wifi-hotspots"),
        service("Devices & wearables", "/devices-wearables"),
        service("Telecom loyalty", "/telecom-loyalty", "Zoiko Loop"),
      ],
    },
    {
      ...link("Go", "/go"),
      icon: Plane,
      items: [
        service("Flights, rail & coach travel", "/flights-rail-coach", "Zoiko Travel / travel partners"),
        service("Accommodation & stays", "/accommodation-stays", "Zoiko Rooms"),
        service("Rides, taxis & transfers", "/rides-transportation", "Zoiko Rides · DriverXtra"),
        service("Car, bike & scooter rentals", "/car-bike-scooter-rentals"),
        service("Fuel, EV charging & parking", "/fuel-ev-charging-parking"),
        service("Roadside assistance & servicing", "/roadside-assistance-servicing"),
        service("Airport lounges & baggage", "/airport-lounges-baggage"),
      ],
    },
    {
      ...link("Live", "/live"),
      icon: HeartPulse,
      items: [
        service("Healthcare & pharmacy", "/healthcare-pharmacy", "ZoikoMeds"),
        service("Groceries, food & dining", "/food-dining", "Noxx brands"),
        service("Beauty & personal care", "/beauty-personal-care", "Dermisque · ZoikoDerm"),
        service("Fitness & well-being", "/fitness-well-being"),
        service("Home & household supplies", "/home-household-supplies"),
        service("Local repairs & parcel delivery", "/local-repairs-parcel-delivery"),
        service("Family & caregiving", "/family-caregiving"),
        service("Pet care & animal wellness", "/pet-care-animal-wellness"),
      ],
    },
    {
      ...link("Enjoy & Grow", "/enjoy"),
      icon: Compass,
      items: [
        service("Entertainment & on-demand media", "/entertainment-media"),
        service("Live events & experiences", "/live-events-experiences", "Zoiko Stream / event partners"),
        service("Gaming & interactive media", "/gaming-interactive-media"),
        service("Books, audiobooks & reading", "/books-audiobooks-reading"),
        service("Fashion & general retail", "/fashion-general-retail"),
        service("Learning & career skills", "/learning-career-skills"),
        service("Digital tools & productivity", "/digital-tools-productivity"),
        service("Digital security & privacy", "/digital-security-privacy"),
      ],
    },
    {
      ...link("Money & Finance", "/money-finance"),
      icon: Wallet,
      items: [
        service("All financial services", "/financial-services"),
        service("Payments & digital wallets", "/payments-digital-wallets"),
        service("International money transfers", "/international-money-transfers"),
        service("Currency exchange", "/currency-exchange"),
        service("Budgeting & financial insights", "/budgeting-financial-insights"),
        service("Insurance & financial protection", "/insurance-financial-protection"),
        service("Financial partner services", "/financial-partner-services"),
      ],
      suppliers: { title: "Zoiko Financial Group", brands: "Zoiko Pay · Zoiko Remit · Talvrin" },
    },
  ] as (NavLink & { icon: LucideIcon; items: BenefitItem[]; suppliers?: { title: string; brands: string } })[],
  partners: {
    title: "Partner Benefits",
    icon: Handshake,
    all: link("All partner benefits", "/partner-benefits"),
    groups: [
      { title: "Discover partners", links: [partnerDirectory, link("Featured partners", "/featured-partners")] },
      { title: "Find offers", links: [link("Partner offers", "/partner-offers"), link("New partner offers", "/new-partner-offers")] },
      {
        title: "Explore by location",
        links: [
          link("Local partner benefits", "/local-partner-benefits"),
          link("Global partner benefits", "/global-partner-benefits"),
        ],
      },
    ],
  },
  note: "Full-catalog preview. Services and partners vary by market and membership plan.",
  links: [checkAvailability, comparePlans],
};

/** Main navigation, left to right. Benefits sits second, with its own panel. */
export const mainMenus: (MegaMenu | typeof benefitsMenu)[] = [
  membershipMenu,
  benefitsMenu,
  lifestyleMenu,
  shopMenu,
  travelMenu,
  rewardsMenu,
  savingsMenu,
  discoverMenu,
  moreMenu,
];

export type MenuSection = NavLink & { icon: LucideIcon; overview: NavLink; groups: { title: string; links: NavLink[] }[] };

/** Every header menu as plain titled lists, for the mobile menu, search and the page list. */
export const menuSections: MenuSection[] = [...mainMenus, businessMenu, partnerMenu, supportMenu].map((menu) => {
  const { label, overview } = menu;
  const groups =
    "groups" in menu
      ? [
          ...menu.groups.map(({ label: title, href, items }) => ({ title, links: [{ label: `All of ${title}`, href }, ...items] })),
          { title: menu.partners.title, links: [menu.partners.all, ...menu.partners.groups.flatMap(({ links }) => links)] },
        ]
      : [
          ...menu.columns.flat().map(({ title, items }) => ({ title, links: items as NavLink[] })),
          ...(menu.links.length ? [{ title: "Related", links: menu.links }] : []),
        ];
  // These two share an icon in their headings, which would look like a mistake in a list.
  const icon = menu === membershipMenu ? CreditCard : menu === benefitsMenu ? Gift : overview.icon;
  return { label, href: overview.href, icon, overview, groups };
});
