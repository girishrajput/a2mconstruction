/**
 * News & insights articles.
 *
 * The initial articles are educational industry content. Company announcements
 * and project highlights can be added here (or migrated to MDX / a CMS later)
 * using the same shape.
 */
import type { Sector } from "./site";

export type PostCategory = "Industry Insights" | "Maintenance Guides" | "Glazing Guides";

export type Post = {
  slug: string;
  title: string;
  category: PostCategory;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  excerpt: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  sections: { heading?: string; paragraphs: string[]; list?: string[] }[];
  /** Service slugs to link at the end of the article */
  relatedServices: string[];
  sectors?: Sector["slug"][];
  seo: { title: string; description: string };
};

export const posts: Post[] = [
  {
    slug: "what-is-a-building-envelope",
    title: "What Is a Building Envelope? A Guide for Commercial Building Owners",
    category: "Industry Insights",
    date: "2026-11-18",
    excerpt:
      "The roof, walls, windows and joints that separate the inside of your building from the weather are a single system. Here is what commercial owners should know about keeping it weathertight.",
    readingMinutes: 4,
    image: "/images/news/building-envelope.jpg",
    imageAlt: "Placeholder illustration for an article about the building envelope",
    sections: [
      {
        paragraphs: [
          "A building envelope is everything that separates the conditioned interior of a building from the outdoors: the roof, the exterior walls, the windows and curtain walls, the waterproofing beneath plazas and parking decks, and every joint, flashing and sealant that ties them together. It is a single system, even though it is built from many parts and often by several different trades.",
          "For commercial, industrial and institutional buildings in Los Angeles, the envelope has to handle intense sun, seasonal rain, wind, seismic movement and, in many buildings, constant foot traffic and rooftop equipment. When one part fails, water rarely stays where it entered, which is why a stain on a ceiling can be the first sign of a problem two floors above.",
        ],
      },
      {
        heading: "The main components of an envelope",
        paragraphs: [
          "Most commercial envelope systems fall into a handful of categories, and each one depends on the others to perform.",
        ],
        list: [
          "Roofing systems such as built-up, single-ply, modified bitumen, foam, metal and coated roofs.",
          "Waterproofing below grade, between slabs, on walls and on parking and plaza decks.",
          "Sheet metal — copings, edge metal, gutters and flashings that terminate every roof and wall.",
          "Glazing systems, including storefronts, curtain walls, windows, atriums and skylights.",
          "Sealants and expansion joints that absorb movement and keep water out of the gaps.",
        ],
      },
      {
        heading: "Why one contractor matters",
        paragraphs: [
          "Most leaks start at a transition between systems: where a skylight meets a roof, where a curtain wall meets a plaza deck, or where a pipe penetrates a membrane. When each system is installed by a different contractor, those transitions become everyone's responsibility and no one's. A building envelope contractor that installs roofing, waterproofing, sheet metal and glazing with its own crews can detail and warrant those transitions as part of one system.",
        ],
      },
      {
        heading: "Keeping the envelope in good condition",
        paragraphs: [
          "Envelope problems develop slowly and then suddenly. Scheduled inspections, cleaned drains, renewed sealants and small repairs cost a fraction of interior damage and emergency work. If your building has not had an envelope inspection in several years, start with a roof assessment — it is the largest and most exposed part of the system.",
        ],
      },
    ],
    relatedServices: ["roofing", "waterproofing", "sheet-metal", "glazing"],
    seo: {
      title: "What Is a Building Envelope? | A2M Construction Inc.",
      description:
        "A plain-English guide to the commercial building envelope: roofing, waterproofing, sheet metal and glazing, and why transitions between them matter.",
    },
  },
  {
    slug: "cool-roofs-energy-savings",
    title: "Cool Roofs and Energy Savings for Los Angeles Commercial Buildings",
    category: "Industry Insights",
    date: "2026-10-27",
    excerpt:
      "Reflective roofs lower surface temperatures, cut cooling demand and help California buildings meet energy requirements. Here is how cool roofs work and when they make sense.",
    readingMinutes: 4,
    image: "/images/news/cool-roofs.jpg",
    imageAlt: "Placeholder illustration for an article about cool roofs",
    sections: [
      {
        paragraphs: [
          "A cool roof is a roof that reflects more sunlight and absorbs less heat than a standard roof. On a sunny Los Angeles afternoon a dark low-slope roof can reach temperatures well above the air temperature, and much of that heat travels into the building. A reflective membrane or coating keeps the surface far cooler, which reduces the load on air-conditioning equipment and improves comfort on the top floor.",
        ],
      },
      {
        heading: "How cool roofs are measured",
        paragraphs: [
          "Roof products are rated for solar reflectance (how much sunlight they bounce back) and thermal emittance (how efficiently they release absorbed heat). These two properties are combined into a solar reflectance index. Products with higher values stay cooler in the sun. Ratings can decline as a roof ages and collects dirt, so periodic cleaning and, for coated roofs, recoating are part of keeping the benefit.",
        ],
      },
      {
        heading: "Cool roofing options",
        paragraphs: ["Cool roof performance can be achieved in several ways, depending on the existing roof:"],
        list: [
          "White or light-colored single-ply membranes on new or re-roofed buildings.",
          "Reflective elastomeric coatings applied over an existing membrane that is still sound.",
          "Cool-rated modified bitumen and built-up systems with reflective granules or coatings.",
          "Vegetated green roofs, which cool through shading and evaporation rather than reflection.",
        ],
      },
      {
        heading: "Is a cool roof right for your building?",
        paragraphs: [
          "Cool roofs deliver the biggest savings on low-slope buildings with high air-conditioning loads, such as warehouses, retail centers and schools, and on buildings whose top floor is occupied. They are also a practical way to support compliance with California's building energy standards, which include cool-roof requirements for many low-slope commercial roofs. Because the roof surface must be compatible with the coating or membrane, have an envelope contractor evaluate the existing roof before choosing a system.",
        ],
      },
    ],
    relatedServices: ["sustainable-energy", "roofing", "repairs-maintenance"],
    seo: {
      title: "Cool Roofs & Energy Savings for Commercial Buildings | A2M",
      description:
        "How cool roofs work, how solar reflectance is measured and when a reflective roof or coating makes sense for commercial buildings in Los Angeles.",
    },
  },
  {
    slug: "what-to-do-when-your-commercial-roof-leaks",
    title: "What to Do When Your Commercial Roof Leaks",
    category: "Maintenance Guides",
    date: "2026-09-30",
    excerpt:
      "A step-by-step checklist for property managers and building owners: contain the damage, find the source, make the repair and prevent the next leak.",
    readingMinutes: 3,
    image: "/images/news/roof-leak.jpg",
    imageAlt: "Placeholder illustration for an article about commercial roof leaks",
    sections: [
      {
        paragraphs: [
          "A roof leak is always urgent, but the right first steps can limit the damage and make the repair faster. Here is the sequence we recommend to property managers and building owners across Los Angeles.",
        ],
      },
      {
        heading: "1. Protect people and property",
        paragraphs: [
          "Move furniture, equipment and inventory out of the wet area, and place containers to catch water. If water is near electrical panels, outlets or lighting, keep staff away and have the circuits checked before anything else.",
        ],
      },
      {
        heading: "2. Do not go on the roof during the storm",
        paragraphs: [
          "Wet membranes, ponded water and lightning make a roof during rain one of the most dangerous places on a building. Note where the water is entering and take photos; the investigation can wait until it is safe.",
        ],
      },
      {
        heading: "3. Call a roof service professional",
        paragraphs: [
          "Water travels along decking, pipes and walls before it drips, so the entry point is rarely directly above the stain. A service technician will trace the path on the roof and check the usual suspects: penetrations, drains, seams, skylights, metal edges and parapets. Call A2M Construction's Roof Service Department at (818) 995-9459 for emergency leak response.",
        ],
      },
      {
        heading: "4. Repair, then plan",
        paragraphs: [
          "A proper repair addresses the cause, not just the symptom. Once the leak is stopped, ask for an assessment of the rest of the roof. Repeated leaks in different places are often a sign that a roof is reaching the end of its life, and a planned repair or re-roof is far less disruptive than a series of emergency calls.",
        ],
      },
    ],
    relatedServices: ["repairs-maintenance", "roofing", "waterproofing"],
    seo: {
      title: "What to Do if Your Commercial Roof Leaks | A2M Construction",
      description:
        "A practical checklist for handling a commercial roof leak: contain the damage, stay off the wet roof, call a roof service professional and plan the repair.",
    },
  },
  {
    slug: "green-roofs-for-commercial-buildings",
    title: "Green Roofs for Commercial Buildings: Benefits and Basics",
    category: "Industry Insights",
    date: "2026-08-19",
    excerpt:
      "Vegetated roofs insulate buildings, manage stormwater and extend roof life. Here is what is involved in a commercial green roof, from waterproofing to planting.",
    readingMinutes: 4,
    image: "/images/news/green-roofs.jpg",
    imageAlt: "Placeholder illustration for an article about green roofs",
    sections: [
      {
        paragraphs: [
          "A green (vegetated) roof is a layered assembly in which plants grow in a lightweight medium over a waterproofed roof deck. In commercial construction, green roofs are valued for lowering cooling loads, reducing stormwater runoff, extending the life of the waterproofing membrane and creating usable green space on dense urban sites.",
        ],
      },
      {
        heading: "The layers of a green roof",
        paragraphs: ["Every green roof is built on the same basic stack, from the deck up:"],
        list: [
          "A structural deck designed for the added weight of the saturated system.",
          "A waterproofing membrane, usually with root-resistant protection.",
          "A drainage and retention layer that stores water for plants and releases the excess.",
          "A filter fabric that keeps growing media out of the drainage layer.",
          "A lightweight engineered growing media.",
          "Plants chosen for drought tolerance and shallow roots, such as sedums and native grasses.",
        ],
      },
      {
        heading: "Extensive versus intensive",
        paragraphs: [
          "Extensive green roofs are shallow, lightweight and planted with low-maintenance succulents; they are the common choice for commercial buildings. Intensive green roofs have deeper soil and can support lawns, shrubs and trees, but they require far more structural capacity and maintenance.",
        ],
      },
      {
        heading: "Waterproofing is the foundation",
        paragraphs: [
          "Because plants and irrigation water sit directly on the membrane, the waterproofing beneath a green roof must be installed flawlessly and be safe to maintain for decades. This is why green roofs should be designed and installed by a building envelope contractor with experience in both roofing and waterproofing, not added on top of an existing roof as an afterthought.",
        ],
      },
    ],
    relatedServices: ["sustainable-energy", "roofing", "waterproofing"],
    seo: {
      title: "Green Roofs for Commercial Buildings | A2M Construction",
      description:
        "How vegetated green roofs work, the layers involved, extensive versus intensive systems and why waterproofing is the foundation of a green roof.",
    },
  },
  {
    slug: "curtain-wall-vs-storefront",
    title: "Curtain Wall vs. Storefront: Choosing the Right Glazing System",
    category: "Glazing Guides",
    date: "2026-07-22",
    excerpt:
      "Storefronts and curtain walls look similar but solve different problems. Learn how they differ in structure, performance and cost before your next glazing project.",
    readingMinutes: 4,
    image: "/images/news/curtain-wall-vs-storefront.jpg",
    imageAlt: "Placeholder illustration for an article comparing curtain walls and storefronts",
    sections: [
      {
        paragraphs: [
          "Storefront and curtain wall are the two most common commercial glazing systems, and they are often confused. Both use aluminum framing and large glass panels, but they are engineered for different building heights, loads and performance requirements.",
        ],
      },
      {
        heading: "Storefront systems",
        paragraphs: [
          "A storefront is a site-assembled system of aluminum framing, typically used for ground-floor retail, entrances and low-rise buildings. The framing members run from floor to head in long lengths and are relatively economical. Storefronts have limits on the height and width of each glazed opening and on how much wind and water pressure they can resist, which is why they are best suited to single-story applications.",
        ],
      },
      {
        heading: "Curtain wall systems",
        paragraphs: [
          "A curtain wall is a non-structural exterior wall that carries only its own weight plus wind and seismic loads. It is engineered for multi-story facades, with movement accommodation between floors, higher water and air performance, and the ability to support larger panes of glass. Curtain walls can be stick-built on site from mullions and glass, or prefabricated as unitized panels in a factory and hung on the building.",
        ],
      },
      {
        heading: "Choosing between them",
        paragraphs: ["Consider the following when selecting a system:"],
        list: [
          "Building height and the expected wind loads on each elevation.",
          "Thermal performance and energy code requirements for the project.",
          "The size of the glass openings and the desired sightlines.",
          "Budget and schedule: storefronts are typically faster and less expensive per square foot.",
          "How the system transitions to the roof, plaza decks and adjacent wall assemblies.",
        ],
      },
      {
        paragraphs: [
          "Many commercial buildings use both: a curtain wall on the tower and storefronts at street level. A glazing contractor that also handles the waterproofing and sheet metal around each system can make those transitions weathertight from the start.",
        ],
      },
    ],
    relatedServices: ["glazing", "sheet-metal", "waterproofing"],
    seo: {
      title: "Curtain Wall vs. Storefront: Choosing Glazing | A2M",
      description:
        "Storefront and curtain wall systems compared: structure, performance, water penetration, cost and when to use each one on commercial buildings in Los Angeles.",
    },
  },
  {
    slug: "roof-asset-management-planning",
    title: "Roof Asset Management: Planning Repairs Before They Become Emergencies",
    category: "Maintenance Guides",
    date: "2026-06-15",
    excerpt:
      "A roof asset management program turns emergency leak calls into a planned budget. Here is what is included and why portfolio owners use it.",
    readingMinutes: 3,
    image: "/images/news/roof-asset-management.jpg",
    imageAlt: "Placeholder illustration for an article about roof asset management",
    sections: [
      {
        paragraphs: [
          "For owners and facility managers with several buildings, roofs are easy to ignore until a leak forces attention. A roof asset management program replaces that reactive cycle with a plan: regular inspections, documented conditions and a prioritized budget for repairs and replacement.",
        ],
      },
      {
        heading: "What a program includes",
        paragraphs: ["A typical roof asset management program covers:"],
        list: [
          "Scheduled inspections of every roof, usually twice a year and after major storms.",
          "A condition report and photographs for each roof, updated at every visit.",
          "Preventive maintenance: clearing drains, gutters and scuppers, and sealing small defects.",
          "Prioritized repair recommendations with budgets for each building.",
          "Emergency leak response from a crew that already knows the roofs.",
        ],
      },
      {
        heading: "Why it saves money",
        paragraphs: [
          "Small defects are inexpensive to repair when they are found early. Left alone, the same defects allow water into insulation and decking, which turns a minor repair into a section replacement and often adds interior damage, tenant disruption and mold remediation. A planned program also spreads costs across budget years instead of concentrating them in an emergency.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "Start with an assessment of each roof's age, system type, drainage and current defects. From there, a building envelope contractor can group the roofs by condition, schedule the maintenance and build a repair budget for the next several years. A2M Construction's Roof Service Department provides this program for commercial, institutional and public works portfolios throughout Los Angeles.",
        ],
      },
    ],
    relatedServices: ["repairs-maintenance", "roofing"],
    seo: {
      title: "Roof Asset Management for Commercial Portfolios | A2M",
      description:
        "What a roof asset management program includes and how planned inspections and preventive maintenance save money for commercial building portfolios.",
    },
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRecentPosts(limit = 3): Post[] {
  return [...posts]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, limit);
}
