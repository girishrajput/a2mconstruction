/**
 * Central business information for A2M Construction Inc.
 * Everything customer-facing (layout JSON-LD, footer, contact cards, sitemap)
 * reads from this file so a change of address or phone is a one-line edit.
 */

export type SocialLink = {
  label: string;
  /** Icon key rendered by <SocialIcon /> */
  icon: "news" | "x" | "facebook" | "linkedin" | "bbb" | "youtube" | "yelp";
  /**
   * Destination. Internal routes start with "/". External profiles that have
   * not been published yet are left as an empty string and rendered as a
   * non-interactive "coming soon" item until the real URL is added here.
   */
  href: string;
};

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://a2mconstruction.com";

export const site = {
  name: "A2M Construction Inc.",
  shortName: "A2M Construction",
  url: rawUrl.replace(/\/+$/, ""),
  tagline: "We are the one-stop shop for all your construction projects.",
  subHeadline: "Welcome to a world of possibilities!",
  positioning:
    "A2M Construction provides Building Envelope Services to its clientele in the commercial, industrial, institutional, and local, State, and Federal public works sectors with factory-trained Union craftsmen and women using the highest quality materials and products.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  address: {
    street: "15760 Ventura Boulevard #700",
    city: "Encino",
    region: "CA",
    postalCode: "91436",
    country: "US",
  },
  phones: {
    office: { label: "(818) 995-9459", href: "tel:+18189959459", e164: "+18189959459" },
    mobile: { label: "(310) 210-0367", href: "tel:+13102100367", e164: "+13102100367" },
  },
  serviceAreas: ["Encino", "Los Angeles", "San Fernando Valley"],
  // Key-free Google Maps embed of the office address.
  mapEmbedUrl:
    "https://www.google.com/maps?q=15760+Ventura+Boulevard+%23700,+Encino,+CA+91436&output=embed",
  mapLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=15760+Ventura+Boulevard+%23700%2C+Encino%2C+CA+91436",
  designCredit: { label: "PCHelperTeam", href: "http://www.pchelperteam.com" },
  photoCredit: "Soroush Sabzi",
  copyright: "© 2026 A2M Construction Inc. All rights reserved. Design by PCHelperTeam. Photos by Soroush Sabzi.",
  social: [
    { label: "News", icon: "news", href: "/news" },
    { label: "Twitter / X", icon: "x", href: "" },
    { label: "Facebook", icon: "facebook", href: "" },
    { label: "LinkedIn", icon: "linkedin", href: "" },
    { label: "Better Business Bureau", icon: "bbb", href: "" },
    { label: "YouTube", icon: "youtube", href: "" },
    { label: "Yelp", icon: "yelp", href: "" },
  ] satisfies SocialLink[],
  ogImage: "/og/a2m-construction-og.png",
} as const;

/** One-line formatted street address, e.g. for the footer and JSON-LD. */
export function formatAddress(includeCountry = false): string {
  const a = site.address;
  const line = `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
  return includeCountry ? `${line}, ${a.country}` : line;
}

export type Sector = {
  slug: "commercial" | "industrial" | "institutional" | "public-works";
  name: string;
  shortName: string;
  description: string;
  examples: string[];
  /** Icon key rendered by <Icon /> */
  icon: string;
  image: string;
};

export const sectors: Sector[] = [
  {
    slug: "commercial",
    name: "Commercial",
    shortName: "Commercial",
    description:
      "Office buildings, retail centers, hotels and mixed-use developments where building envelope work must happen around tenants, customers and busy schedules.",
    examples: [
      "Office buildings and corporate campuses",
      "Retail centers and shopping plazas",
      "Hotels and hospitality",
      "Mixed-use and multi-family developments",
    ],
    icon: "building",
    image: "/images/sectors/commercial.jpg",
  },
  {
    slug: "industrial",
    name: "Industrial",
    shortName: "Industrial",
    description:
      "Warehouses, distribution centers and manufacturing facilities that need durable, low-maintenance envelope systems installed with minimal downtime.",
    examples: [
      "Warehouses and distribution centers",
      "Manufacturing and processing plants",
      "Cold storage and food facilities",
      "Logistics and fulfillment hubs",
    ],
    icon: "factory",
    image: "/images/sectors/industrial.jpg",
  },
  {
    slug: "institutional",
    name: "Institutional",
    shortName: "Institutional",
    description:
      "Schools, universities, hospitals and civic buildings, where occupant safety, code compliance and long service life come first.",
    examples: [
      "Schools, colleges and universities",
      "Hospitals and medical facilities",
      "Civic, cultural and government buildings",
      "Places of worship and community centers",
    ],
    icon: "school",
    image: "/images/sectors/institutional.jpg",
  },
  {
    slug: "public-works",
    name: "Local, State & Federal Public Works",
    shortName: "Public Works",
    description:
      "Public works projects for cities, counties, school districts, State of California agencies and Federal facilities, delivered by Union crews.",
    examples: [
      "City and county facilities",
      "School district modernizations",
      "Courthouses and government offices",
      "Transit, utility and Federal buildings",
    ],
    icon: "landmark",
    image: "/images/sectors/public-works.jpg",
  },
];

export function getSector(slug: Sector["slug"]): Sector {
  const found = sectors.find((s) => s.slug === slug);
  if (!found) {
    throw new Error(`Unknown sector: ${slug}`);
  }
  return found;
}
