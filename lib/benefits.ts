import {
  BedDouble,
  CarFront,
  Clapperboard,
  HeartPulse,
  Plane,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  SprayCan,
  Store,
  Utensils,
  Wifi,
  type LucideIcon,
} from "lucide-react";

export type Benefit = {
  name: string;
  href: string;
  icon: LucideIcon;
  description: string;
  /** Open in the United States today. Everything else is planned. */
  available?: boolean;
  supplier?: string;
  photo?: string;
};

export type BenefitGroup = { name: string; summary: string; color: string; benefits: Benefit[] };

/** Clockwise from the top of the membership dial. */
export const benefitGroups: BenefitGroup[] = [
  {
    name: "Connect",
    summary: "Mobile, Travel data, Home internet",
    color: "#5fe0c4",
    benefits: [
      {
        name: "Mobile connectivity",
        href: "/mobile-connectivity",
        icon: Smartphone,
        description: "Member benefits on phone plans.",
        available: true,
        supplier: "Zoiko Mobile",
        photo: "/home/benefit-mobile-connectivity.webp",
      },
      {
        name: "International connectivity",
        href: "/international-connectivity",
        icon: Plane,
        description: "Data for your trip, set up before you fly.",
        available: true,
        supplier: "Zoiko Orbit",
        photo: "/home/dial-airport-traveller.webp",
      },
      { name: "Broadband and telecom", href: "/broadband-telecom", icon: Wifi, description: "Home internet." },
    ],
  },
  {
    name: "Go",
    summary: "Rides, Stays, Local services",
    color: "#8fb8ff",
    benefits: [
      { name: "Transport and mobility", href: "/transport-mobility", icon: CarFront, description: "Rides around town." },
      { name: "Accommodation and travel", href: "/accommodation-travel", icon: BedDouble, description: "Places to stay." },
      { name: "Local services", href: "/local-services", icon: Store, description: "Services near you." },
    ],
  },
  {
    name: "Live",
    summary: "Health, Food, Personal care",
    color: "#ffd085",
    benefits: [
      { name: "Healthcare and pharmacy", href: "/healthcare-pharmacy", icon: HeartPulse, description: "Approved health services." },
      { name: "Food and essentials", href: "/food-essentials", icon: Utensils, description: "Meals in and out." },
      { name: "Personal care and wellness", href: "/personal-care-wellness", icon: SprayCan, description: "Skin care and wellness." },
    ],
  },
  {
    name: "Enjoy",
    summary: "Entertainment, Shopping, Device care",
    color: "#ff9fb0",
    benefits: [
      {
        name: "Entertainment and media",
        href: "/entertainment-media",
        icon: Clapperboard,
        description: "Shows and streaming for members.",
        available: true,
        supplier: "Zoiko TV and Zoiko Media",
        photo: "/home/benefit-entertainment.webp",
      },
      {
        name: "Shopping and consumer products",
        href: "/shopping-consumer-products",
        icon: ShoppingBag,
        description: "Member offers from partner stores.",
        available: true,
        supplier: "partner stores, named on each offer",
        photo: "/home/benefit-shopping.webp",
      },
      {
        name: "Digital services and protection",
        href: "/digital-services-protection",
        icon: ShieldCheck,
        description: "Tools for your devices.",
      },
    ],
  },
];
