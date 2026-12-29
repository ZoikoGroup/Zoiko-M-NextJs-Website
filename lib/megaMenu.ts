import {
  Accessibility,
  Award,
  BadgePercent,
  BedDouble,
  BookOpen,
  BookOpenText,
  Building2,
  Calculator,
  CalendarHeart,
  CarFront,
  Clapperboard,
  Coins,
  Compass,
  Crown,
  FileText,
  Gem,
  Gift,
  Globe,
  GraduationCap,
  HandCoins,
  HeartPulse,
  Info,
  LayoutGrid,
  Library,
  Luggage,
  Map as MapIcon,
  MapPin,
  MapPinned,
  MonitorSmartphone,
  PackageCheck,
  PartyPopper,
  PiggyBank,
  Plane,
  ReceiptText,
  Route,
  Scale,
  ShieldCheck,
  ShoppingBag,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  SprayCan,
  Sprout,
  Star,
  Store,
  Tag,
  Tags,
  Ticket,
  User,
  Users,
  Utensils,
  Wallet,
  Waypoints,
  Wifi,
  type LucideIcon,
} from "lucide-react";

/** Content of the full-width header menus. An item without `href` is shown greyed out and isn't a link. */

export type MegaItem = {
  label: string;
  href?: string;
  icon: LucideIcon;
  description?: string;
  planned?: boolean;
};
export type MegaColumn = { title?: string; items: MegaItem[] };
export type MegaMenu = {
  label: string;
  overview: { label: string; href: string; icon: LucideIcon; description: string };
  columns: MegaColumn[];
  feature: { title: string; text: string; image: string; imageWidth: number; link: { label: string; href: string } };
};

const item = (label: string, href: string, icon: LucideIcon, description?: string): MegaItem => ({
  label,
  href,
  icon,
  description,
});
const planned = (...args: Parameters<typeof item>): MegaItem => ({ ...item(...args), planned: true });
const notOpen = (label: string, icon: LucideIcon, description: string): MegaItem => ({ label, icon, description });

export const megaMenus: MegaMenu[] = [
  {
    label: "Membership",
    overview: {
      label: "Compare plans",
      href: "/compare-plans",
      icon: LayoutGrid,
      description: "Prices, benefits and limits side by side.",
    },
    columns: [
      {
        title: "Plans",
        items: [
          item("Essential", "/essential", Sprout, "For trying Zoiko M."),
          item("Plus", "/plus", Star, "For everyday use."),
          planned("Premium", "/premium", Gem, "For broader use."),
          planned("Elite", "/elite", Crown, "The widest set of benefits."),
        ],
      },
      {
        title: "Member types",
        items: [
          planned("Student", "/student-membership", GraduationCap, "For people in education."),
          planned("Corporate", "/corporate-membership", Building2, "One agreement for your team."),
          planned("Employee & Sponsored", "/employee-membership", Users, "Offered by an employer or sponsor."),
        ],
      },
    ],
    feature: {
      title: "One membership for everyday life",
      text: "See the price, tax and renewal date before you pay.",
      image: "/dropdown/membership-menu.png",
      imageWidth: 400,
      link: { label: "Compare plans", href: "/compare-plans" },
    },
  },
  {
    label: "Benefits",
    overview: {
      label: "All benefits",
      href: "/all-benefits",
      icon: Gift,
      description: "Twelve categories, with what is open where you live.",
    },
    columns: [
      {
        title: "Connect",
        items: [
          item("Mobile connectivity", "/mobile-connectivity", Smartphone),
          item("International connectivity", "/international-connectivity", Plane),
          planned("Broadband & telecom", "/broadband-telecom", Wifi),
        ],
      },
      {
        title: "Go",
        items: [
          planned("Transport & mobility", "/transport-mobility", CarFront),
          planned("Accommodation & travel", "/accommodation-travel", BedDouble),
          planned("Local services", "/local-services", Store),
        ],
      },
      {
        title: "Live",
        items: [
          planned("Healthcare & pharmacy", "/healthcare-pharmacy", HeartPulse),
          planned("Food & essentials", "/food-essentials", Utensils),
          planned("Personal care & wellness", "/personal-care-wellness", SprayCan),
        ],
      },
      {
        title: "Enjoy",
        items: [
          item("Entertainment & media", "/entertainment-media", Clapperboard),
          item("Shopping & consumer products", "/shopping-consumer-products", ShoppingBag),
          planned("Digital services & protection", "/digital-services-protection", ShieldCheck),
        ],
      },
    ],
    feature: {
      title: "What is open near you",
      text: "Each benefit names its supplier.",
      image: "/dropdown/benefits-menu.png",
      imageWidth: 320,
      link: { label: "Check availability", href: "/check-availability" },
    },
  },
  {
    label: "Lifestyle",
    overview: {
      label: "Lifestyle overview",
      href: "/lifestyle",
      icon: Sparkles,
      description: "Everyday living, gathered in one place.",
    },
    columns: [
      {
        title: "Everyday living",
        items: [
          planned("Health & wellness", "/health-wellness", HeartPulse, "Approved health services."),
          planned("Beauty & personal care", "/beauty-personal-care", SprayCan, "Skin care and wellness."),
          planned("Food & dining", "/food-dining", Utensils, "Meals in and out."),
          planned("Home & everyday essentials", "/home-everyday-essentials", ShoppingBasket, "The basics you buy again."),
        ],
      },
      {
        title: "Connected living",
        items: [
          item("Entertainment & streaming", "/entertainment", Clapperboard, "Shows for evenings in."),
          planned("Digital lifestyle", "/digital-lifestyle", MonitorSmartphone, "Tools for your devices."),
          planned("Local experiences", "/local-experiences", MapPinned, "Services near you."),
        ],
      },
    ],
    feature: {
      title: "For the life you already have",
      text: "Food, health, entertainment and time off.",
      image: "/dropdown/lifestyle-menu.png",
      imageWidth: 400,
      link: { label: "Explore lifestyle", href: "/lifestyle" },
    },
  },
  {
    label: "Shop & Offers",
    overview: {
      label: "Shop & Offers overview",
      href: "/shop-offers",
      icon: ShoppingBag,
      description: "How member offers will work.",
    },
    columns: [
      {
        title: "Shopping",
        items: [
          planned("Shop by category", "/shop-by-category", LayoutGrid, "By the kind of thing you need."),
          planned("Shop by brand", "/shop-by-brand", Tag, "By the brands you use."),
          planned("Partner stores", "/partner-stores", Store, "Who gives members a benefit."),
          planned("Featured products", "/featured-products", PackageCheck, "A short list worth a look."),
        ],
      },
      {
        title: "Member offers",
        items: [
          planned("Latest offers", "/latest-offers", BadgePercent, "Newest first, with end dates."),
          planned("Member-only prices", "/member-only-prices", Tags, "Beside the price others pay."),
          planned("Seasonal offers", "/seasonal-offers", CalendarHeart, "For the time of year."),
          planned("Local offers", "/local-offers", MapPin, "From businesses near you."),
        ],
      },
    ],
    feature: {
      title: "Offers with the store named",
      text: "Partner stores appear here once they are certified.",
      image: "/dropdown/shop-offers-menu.png",
      imageWidth: 400,
      link: { label: "See the shopping benefit", href: "/shopping-consumer-products" },
    },
  },
  {
    label: "Travel & Mobility",
    overview: {
      label: "Travel & Mobility overview",
      href: "/travel-mobility",
      icon: Luggage,
      description: "Data, stays and getting around.",
    },
    columns: [
      {
        title: "Travel",
        items: [
          item("International eSIM", "/international-esim", Smartphone, "Data without swapping cards."),
          item("Travel connectivity", "/travel-connectivity", Globe, "Stay in touch abroad."),
          planned("Accommodation & stays", "/accommodation-stays", BedDouble, "Places to stay."),
          planned("Travel offers", "/travel-offers", Ticket, "Member offers on trips."),
        ],
      },
      {
        title: "Mobility",
        items: [
          planned("Rides & transportation", "/rides-transportation", CarFront, "Rides around town."),
          planned("Local mobility", "/local-mobility", Route, "Getting around near home."),
          planned("Destination guides", "/destination-guides", MapIcon, "What is covered in each place."),
        ],
      },
    ],
    feature: {
      title: "Land ready to go",
      text: "Set up travel data before you leave home.",
      image: "/dropdown/travel-mobility-menu.png",
      imageWidth: 400,
      link: { label: "See travel data", href: "/travel-connectivity" },
    },
  },
  {
    label: "Rewards",
    overview: {
      label: "Rewards overview",
      href: "/rewards",
      icon: Award,
      description: "Planned. Nothing to earn or redeem yet.",
    },
    columns: [
      {
        title: "Earn",
        items: [
          planned("How rewards work", "/how-rewards-work", Info, "What earns, and what does not."),
          planned("Reward points", "/reward-points", Coins, "Value stated plainly."),
          planned("Cashback", "/cashback", HandCoins, "On eligible purchases."),
          planned("Referral rewards", "/referral-rewards", PartyPopper, "For inviting someone new."),
        ],
      },
      {
        title: "Redeem",
        items: [
          planned("Redeem rewards", "/redeem-rewards", Gift, "Use what you have earned."),
          notOpen("Rewards catalog", Library, "Not open yet."),
          notOpen("My rewards", User, "Not open yet."),
          notOpen("Rewards terms", FileText, "Not published yet."),
        ],
      },
    ],
    feature: {
      title: "Rewards are planned",
      text: "The rules come first. There are no approved rates to show yet.",
      image: "/dropdown/rewards-menu.png",
      imageWidth: 400,
      link: { label: "How rewards work", href: "/how-rewards-work" },
    },
  },
];

/** Second level of the More menu, reached from its Savings entry. */
export const savingsMenu: MegaMenu = {
  label: "Savings",
  overview: {
    label: "Savings overview",
    href: "/savings-overview",
    icon: PiggyBank,
    description: "What you paid, set against what you saved.",
  },
  columns: [
    {
      title: "Understand value",
      items: [
        item("Savings calculator", "/savings-calculator", Calculator, "Estimate your own month."),
        item("Monthly savings statement", "/monthly-savings-statement", ReceiptText, "Line by line, each month."),
        item("My savings", "/my-savings", Wallet, "Sign in to see yours."),
      ],
    },
    {
      items: [
        item("Membership value comparison", "/membership-value-comparison", Scale, "Plans side by side."),
        item("How we calculate savings", "/how-we-calculate-savings", BadgePercent, "The price we compare against."),
      ],
    },
  ],
  feature: {
    title: "Is it worth it for you?",
    text: "An estimate, not a promise. No account needed.",
    image: "/dropdown/savings-menu.png",
    imageWidth: 400,
    link: { label: "Open the calculator", href: "/savings-calculator" },
  },
};

/** First level of the More menu, shown beside the Savings entry. */
export const moreColumns: MegaColumn[] = [
  {
    title: "Discover",
    items: [
      item("Explore the Zoiko ecosystem", "/zoiko-ecosystem", Compass),
      item("What’s new", "/whats-new", Sparkles),
      planned("Featured brands", "/featured-brands", Star),
      planned("Lifestyle guides", "/lifestyle-guides", BookOpenText),
      item("Global availability", "/global-availability", MapPin),
    ],
  },
  {
    title: "About Zoiko M",
    items: [
      item("Our story", "/our-story", BookOpen),
      item("Our global presence", "/our-global-presence", Globe),
      item("How it works", "/how-it-works", Waypoints),
      item("Trust & security", "/trust-security", ShieldCheck),
      item("Accessibility", "/accessibility", Accessibility),
    ],
  },
];
