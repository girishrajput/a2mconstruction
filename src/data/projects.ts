/**
 * Project portfolio.
 *
 * Every entry here is a SAMPLE case study created for the site build. The
 * `isPlaceholder` flag shows a small "Sample" badge on cards and detail pages;
 * replace the entries with real A2M projects (and set the flag to false or
 * remove it) before launch.
 */
import type { Sector } from "./site";

export type Project = {
  slug: string;
  title: string;
  sector: Sector["slug"];
  /** Service slugs from ./services used by the portfolio filter */
  services: string[];
  location: string;
  summary: string;
  scope: string[];
  challenge: string;
  solution: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  isPlaceholder: boolean;
  /** Meta description for the case study page (140–160 characters) */
  seo: { title: string; description: string };
};

export const projects: Project[] = [
  {
    slug: "office-building-reroof",
    title: "Office Building Re-roof",
    sector: "commercial",
    services: ["roofing", "sheet-metal"],
    location: "Los Angeles, CA",
    summary:
      "Complete tear-off and re-roof of a multi-tenant office building with new tapered insulation, single-ply membrane and in-house fabricated edge metal.",
    scope: [
      "Tear-off of the existing built-up roof",
      "Tapered polyiso insulation for positive drainage",
      "White single-ply membrane mechanically fastened",
      "Perimeter edge metal, copings and downspouts fabricated in our shop",
    ],
    challenge:
      "The building remained fully occupied during construction, and the existing roof had ponding water in four low areas that had begun to leak into tenant suites.",
    solution:
      "Work was phased in zones so no tenant was exposed to noise for more than two days. Tapered insulation corrected the drainage, and new edge metal and larger downspouts moved storm water off the roof faster.",
    image: "/images/projects/office-reroof.jpg",
    imageAlt: "Placeholder photo for a sample office building re-roof project",
    featured: true,
    isPlaceholder: true,
    seo: {
      title: "Office Building Re-roof | Commercial Construction | A2M",
      description:
        "Sample office building re-roof in Los Angeles by A2M Construction: tear-off, tapered insulation, single-ply membrane and in-house fabricated edge metal.",
    },
  },
  {
    slug: "warehouse-roof-recovery",
    title: "Warehouse Roof Recovery",
    sector: "industrial",
    services: ["roofing", "sustainable-energy"],
    location: "San Fernando Valley, CA",
    summary:
      "Roof recovery over an aging modified bitumen system on a distribution warehouse, finished with a reflective cool-roof coating.",
    scope: [
      "Moisture survey and removal of saturated insulation",
      "Overlay board and adhered membrane recovery",
      "Reflective elastomeric coating system",
      "New roof hatches, curbs and walkway pads",
    ],
    challenge:
      "The owner wanted to avoid the cost and landfill impact of a full tear-off while cutting summer cooling loads in the offices below.",
    solution:
      "A recovery system over the sound portions of the existing roof added a new membrane without a tear-off, and the reflective coating lowered roof surface temperatures for the offices on the top floor.",
    image: "/images/projects/warehouse-roof.jpg",
    imageAlt: "Placeholder photo for a sample warehouse roof recovery project",
    isPlaceholder: true,
    seo: {
      title: "Warehouse Roof Recovery | Industrial Construction | A2M",
      description:
        "Sample warehouse roof recovery in the San Fernando Valley by A2M Construction: membrane recovery and a reflective cool-roof coating without a tear-off.",
    },
  },
  {
    slug: "plaza-deck-waterproofing",
    title: "Plaza Deck Waterproofing",
    sector: "commercial",
    services: ["waterproofing", "sheet-metal"],
    location: "Los Angeles, CA",
    summary:
      "Replacement of a failed plaza deck waterproofing system at a retail center, including new drains, expansion joints and paver setting.",
    scope: [
      "Removal of existing pavers and failed membrane",
      "Concrete repair and crack treatment",
      "Fluid-applied traffic membrane with reinforcement",
      "New area drains and expansion joint system",
    ],
    challenge:
      "Water was migrating into retail and parking levels below the deck, and the deck had to remain partially open to shoppers.",
    solution:
      "The deck was waterproofed in phases at night, with new drains added to eliminate ponding and a movement-capable expansion joint installed at the building separation.",
    image: "/images/projects/plaza-deck.jpg",
    imageAlt: "Placeholder photo for a sample plaza deck waterproofing project",
    featured: true,
    isPlaceholder: true,
    seo: {
      title: "Plaza Deck Waterproofing | Commercial Construction | A2M",
      description:
        "Sample plaza deck waterproofing at a Los Angeles retail center by A2M Construction: concrete repair, traffic membrane, new drains and expansion joints.",
    },
  },
  {
    slug: "subterranean-garage-waterproofing",
    title: "Subterranean Garage Waterproofing",
    sector: "institutional",
    services: ["waterproofing", "plumbing"],
    location: "Encino, CA",
    summary:
      "Negative-side waterproofing and crack injection for a hospital parking structure with chronic water intrusion at cold joints.",
    scope: [
      "Epoxy and polyurethane crack injection",
      "Cold joint treatment at construction joints",
      "Cementitious overlay on retaining walls",
      "Drain cleaning and relocation of area drains",
    ],
    challenge:
      "Water entered the garage at cold joints and tie-rod holes after every rain, creating slip hazards and damaging stored vehicles.",
    solution:
      "Injection ports were used to fill the cracks and voids, a cementitious membrane was applied to the retaining walls, and the drainage was reworked to carry water away from the joints.",
    image: "/images/projects/parking-garage.jpg",
    imageAlt: "Placeholder photo for a sample subterranean garage waterproofing project",
    isPlaceholder: true,
    seo: {
      title: "Subterranean Garage Waterproofing | A2M Construction",
      description:
        "Sample subterranean garage waterproofing in Encino by A2M Construction: crack injection, cold joint treatment and cementitious walls for a hospital.",
    },
  },
  {
    slug: "standing-seam-metal-roof",
    title: "Standing Seam Metal Roof",
    sector: "institutional",
    services: ["sheet-metal", "roofing"],
    location: "Los Angeles, CA",
    summary:
      "Architectural standing seam metal roof for a school administration building, with panels and trim fabricated in our own sheet metal shop.",
    scope: [
      "Standing seam panels rolled to length on site",
      "Custom fascia, gutter and coping profiles",
      "Ice-dam-style cleat fastening for wind uplift",
      "Roof-mounted equipment screens",
    ],
    challenge:
      "The school needed a long-life roof with a distinctive architectural profile that matched other campus buildings constructed decades earlier.",
    solution:
      "Our shop replicated the original coping and fascia profiles, and the new panels were finished to match the campus color palette.",
    image: "/images/projects/standing-seam-metal.jpg",
    imageAlt: "Placeholder photo for a sample standing seam metal roof project",
    isPlaceholder: true,
    seo: {
      title: "Standing Seam Metal Roof | Institutional Construction | A2M",
      description:
        "Sample standing seam metal roof for a Los Angeles school by A2M Construction, with panels, fascia, gutters and copings fabricated in our sheet metal shop.",
    },
  },
  {
    slug: "architectural-wall-panels",
    title: "Architectural Wall Panel System",
    sector: "public-works",
    services: ["sheet-metal", "glazing"],
    location: "Los Angeles, CA",
    summary:
      "Composite wall panel system and ribbon glazing for a city facility modernization, installed as a single coordinated envelope package.",
    scope: [
      "Aluminum composite wall panels with concealed fasteners",
      "Ribbon window replacement with new storefront framing",
      "Sheet metal flashing at all transitions",
    ],
    challenge:
      "The project had a fixed public works schedule and multiple facade trades that needed to be coordinated in a tight window.",
    solution:
      "Panels were fabricated in our shop ahead of the installation window, and the same crew installed the panels, glazing and flashings to keep the schedule on track.",
    image: "/images/projects/wall-panels.jpg",
    imageAlt: "Placeholder photo for a sample architectural wall panel project",
    isPlaceholder: true,
    seo: {
      title: "Architectural Wall Panels | Public Works Project | A2M",
      description:
        "Sample architectural wall panel and ribbon glazing project for a Los Angeles city facility by A2M Construction, installed as one coordinated envelope package.",
    },
  },
  {
    slug: "curtain-wall-storefront",
    title: "Curtain Wall & Storefront Replacement",
    sector: "commercial",
    services: ["glazing", "waterproofing"],
    location: "Los Angeles, CA",
    summary:
      "Replacement of a leaking 1980s storefront and curtain wall on an office tower lobby with a new thermally broken system.",
    scope: [
      "Removal of existing storefront and curtain wall",
      "New thermally broken storefront and curtain wall framing",
      "Perimeter waterproofing and sheet metal flashings",
      "Glass replacement in the lobby atrium",
    ],
    challenge:
      "The lobby remained open to the public, and the original system had no matching replacement parts.",
    solution:
      "The replacement was installed in sections with temporary weather protection each evening, and the new perimeter flashings were integrated with the plaza deck waterproofing below.",
    image: "/images/projects/curtain-wall.jpg",
    imageAlt: "Placeholder photo for a sample curtain wall and storefront project",
    featured: true,
    isPlaceholder: true,
    seo: {
      title: "Curtain Wall & Storefront Replacement | A2M Construction",
      description:
        "Sample curtain wall and storefront replacement on a Los Angeles office tower lobby by A2M Construction with thermally broken framing and new flashings.",
    },
  },
  {
    slug: "atrium-skylight-replacement",
    title: "Atrium Skylight Replacement",
    sector: "institutional",
    services: ["glazing", "sheet-metal", "roofing"],
    location: "San Fernando Valley, CA",
    summary:
      "Replacement of a leaking atrium skylight with a new structural glazing system and new sheet metal curbs.",
    scope: [
      "Removal of the existing glazed skylight",
      "New aluminum framing with high-performance glass",
      "Equipment curbs and flashing fabricated in-house",
      "Roof membrane tie-ins around the new opening",
    ],
    challenge:
      "The atrium housed a library collection that could not be exposed to weather during construction.",
    solution:
      "A temporary weather enclosure protected the interior, and the skylight, curbs and roof tie-ins were completed by one crew so no opening was left unflashed overnight.",
    image: "/images/projects/skylight.jpg",
    imageAlt: "Placeholder photo for a sample atrium skylight replacement project",
    isPlaceholder: true,
    seo: {
      title: "Atrium Skylight Replacement | Institutional Project | A2M",
      description:
        "Sample atrium skylight replacement in the San Fernando Valley by A2M Construction: structural glazing, in-house metal curbs and roof membrane tie-ins.",
    },
  },
  {
    slug: "school-cool-roof",
    title: "Cool Roof for a School Campus",
    sector: "public-works",
    services: ["roofing", "sustainable-energy"],
    location: "Los Angeles, CA",
    summary:
      "Cool roof replacement across four classroom buildings for a school district, completed during summer break.",
    scope: [
      "Tear-off and re-roof of four classroom buildings",
      "Highly reflective single-ply membrane",
      "New insulation to improve thermal performance",
      "Roof drains and overflow scuppers upgraded",
    ],
    challenge:
      "All work had to be finished between the end of one school year and the start of the next, with no disruption to summer programs on site.",
    solution:
      "Multiple Union crews worked in parallel on separate buildings, and the reflective membrane reduced heat gain in the classrooms directly below the roofs.",
    image: "/images/projects/cool-roof-campus.jpg",
    imageAlt: "Placeholder photo for a sample school cool roof project",
    isPlaceholder: true,
    seo: {
      title: "Cool Roof for a School Campus | Public Works | A2M",
      description:
        "Sample cool roof replacement across four school buildings in Los Angeles by A2M Construction, completed over summer break with reflective single-ply membrane.",
    },
  },
  {
    slug: "roof-mounted-solar",
    title: "Roof-Mounted Solar Installation",
    sector: "industrial",
    services: ["sustainable-energy", "roofing", "electrical"],
    location: "San Fernando Valley, CA",
    summary:
      "Roof repairs, new membrane and a ballasted rooftop solar array for a manufacturing facility, delivered as one project.",
    scope: [
      "Roof repairs and new membrane prior to solar installation",
      "Ballasted racking installed over a protection layer",
      "Roof-mounted solar panels with new electrical circuits",
      "Walkway pads and perimeter fall protection anchors",
    ],
    challenge:
      "The roof had five years of remaining life, far less than the expected life of the solar array.",
    solution:
      "The membrane was replaced before the array was installed, and the racking was set on a protection layer so the roof can still be maintained around the panels.",
    image: "/images/projects/solar-roof.jpg",
    imageAlt: "Placeholder photo for a sample roof-mounted solar installation project",
    isPlaceholder: true,
    seo: {
      title: "Roof-Mounted Solar Installation | Industrial Project | A2M",
      description:
        "Sample roof-mounted solar installation in the San Fernando Valley by A2M Construction: new membrane, ballasted racking, panels and circuits in one project.",
    },
  },
  {
    slug: "roof-asset-management-program",
    title: "Roof Asset Management Program",
    sector: "commercial",
    services: ["repairs-maintenance"],
    location: "Los Angeles, CA",
    summary:
      "Ongoing inspections and prioritized repairs for a portfolio of twelve retail buildings managed by one property management firm.",
    scope: [
      "Semi-annual roof inspections and condition reports",
      "Drain cleaning and preventive maintenance",
      "Prioritized repair budgets per building",
      "Emergency leak response for active leaks",
    ],
    challenge:
      "Leaks in the portfolio were being handled reactively, with interior damage costs exceeding the cost of the roof repairs themselves.",
    solution:
      "A roof asset management program gave the owner a clear picture of each roof's condition and a prioritized budget, so problems were fixed before they reached the interiors.",
    image: "/images/projects/roof-asset-program.jpg",
    imageAlt: "Placeholder photo for a sample roof asset management program",
    isPlaceholder: true,
    seo: {
      title: "Roof Asset Management Program | Commercial Projects | A2M",
      description:
        "Sample roof asset management program for twelve Los Angeles retail buildings by A2M Construction: inspections, preventive maintenance and repairs.",
    },
  },
  {
    slug: "emergency-leak-repair",
    title: "Emergency Leak Repair",
    sector: "commercial",
    services: ["repairs-maintenance", "sheet-metal"],
    location: "Encino, CA",
    summary:
      "Emergency response to an active leak at an office building traced to a failed metal coping and cracked sealant at a parapet.",
    scope: [
      "Leak investigation and moisture survey",
      "Replacement of a failed parapet coping",
      "Removal and replacement of perimeter sealant",
      "Interior drying coordination with building management",
    ],
    challenge:
      "Water was entering an electrical room, and the source was two floors above the visible damage.",
    solution:
      "The Roof Service Department traced the water path to a failed coping, replaced the metal with a profile fabricated in our shop and renewed the sealant.",
    image: "/images/projects/leak-repair.jpg",
    imageAlt: "Placeholder photo for a sample emergency leak repair project",
    isPlaceholder: true,
    seo: {
      title: "Emergency Leak Repair | Commercial Construction | A2M",
      description:
        "Sample emergency leak repair at an Encino office building by A2M Construction: leak investigation, parapet coping replacement and new perimeter sealant.",
    },
  },
  {
    slug: "lobby-flooring-renovation",
    title: "Lobby Flooring Renovation",
    sector: "commercial",
    services: ["flooring", "sheet-metal"],
    location: "Los Angeles, CA",
    summary:
      "Polished concrete and porcelain tile lobby renovation completed over a holiday closure for a Class B office building.",
    scope: [
      "Removal of existing flooring and adhesives",
      "Concrete grinding, repair and polishing",
      "Porcelain tile at entrances and elevator lobbies",
      "Stainless transition strips and wall base",
    ],
    challenge:
      "The renovation had to be finished in ten calendar days while the building remained open to tenants.",
    solution:
      "Work was sequenced so one elevator lobby remained in service at all times, and the polishing and tile work were completed ahead of the reopening.",
    image: "/images/projects/lobby-flooring.jpg",
    imageAlt: "Placeholder photo for a sample lobby flooring renovation project",
    isPlaceholder: true,
    seo: {
      title: "Lobby Flooring Renovation | Commercial Construction | A2M",
      description:
        "Sample lobby flooring renovation in a Los Angeles office building by A2M Construction: polished concrete, porcelain tile and stainless transition strips.",
    },
  },
  {
    slug: "restroom-plumbing-upgrade",
    title: "Restroom Plumbing Upgrade",
    sector: "institutional",
    services: ["plumbing", "flooring"],
    location: "Los Angeles, CA",
    summary:
      "Plumbing fixture replacement and restroom modernization for a public facility, with water-efficient fixtures and new flooring.",
    scope: [
      "Replacement of lavatories, water closets and flush valves",
      "Domestic water piping repairs",
      "New porcelain tile flooring and wall base",
    ],
    challenge:
      "The restrooms served a busy public building and only half could be closed at any time.",
    solution:
      "Fixtures were replaced in phases with the plumbing and flooring crews sequenced so each restroom returned to service within days.",
    image: "/images/projects/restroom-plumbing.jpg",
    imageAlt: "Placeholder photo for a sample restroom plumbing upgrade project",
    isPlaceholder: true,
    seo: {
      title: "Restroom Plumbing Upgrade | Institutional Project | A2M",
      description:
        "Sample restroom plumbing upgrade for a Los Angeles public facility by A2M Construction: water-efficient fixtures, piping repairs and new tile flooring.",
    },
  },
  {
    slug: "parking-structure-lighting",
    title: "Parking Structure Lighting",
    sector: "commercial",
    services: ["electrical", "repairs-maintenance"],
    location: "Los Angeles, CA",
    summary:
      "LED lighting retrofit and circuit upgrades for a five-level parking structure at a retail center.",
    scope: [
      "Removal of existing metal halide fixtures",
      "LED fixture installation with occupancy controls",
      "Panel and circuit upgrades",
    ],
    challenge:
      "Light levels were poor and the structure had to stay open to shoppers throughout the retrofit.",
    solution:
      "Fixtures were replaced level by level during off-peak hours, and the new controls reduce energy use when the structure is lightly occupied.",
    image: "/images/projects/parking-lighting.jpg",
    imageAlt: "Placeholder photo for a sample parking structure lighting project",
    isPlaceholder: true,
    seo: {
      title: "Parking Structure Lighting | Commercial Construction | A2M",
      description:
        "Sample LED lighting retrofit for a five-level parking structure at a Los Angeles retail center by A2M Construction, with occupancy controls and new circuits.",
    },
  },
  {
    slug: "data-cabling-build-out",
    title: "Data Cabling Build-Out",
    sector: "commercial",
    services: ["data-telecom-cabling", "electrical"],
    location: "Encino, CA",
    summary:
      "Structured cabling and a new telecommunications room for a growing office tenant, delivered with full labeling and test documentation.",
    scope: [
      "Cat 6A cabling to workstations and access points",
      "Fiber backbone between floors",
      "New equipment rack, patch panels and cable management",
      "Testing, certification and as-built documentation",
    ],
    challenge:
      "The tenant was expanding into a new floor and needed the network live on the first day of occupancy.",
    solution:
      "Cabling was installed ahead of the furniture and fixtures, labeled and tested, and handed over with documentation for the tenant's IT team.",
    image: "/images/projects/cabling-buildout.jpg",
    imageAlt: "Placeholder photo for a sample data cabling build-out project",
    isPlaceholder: true,
    seo: {
      title: "Data Cabling Build-Out | Commercial Construction | A2M",
      description:
        "Sample structured cabling build-out for an Encino office tenant by A2M Construction: Cat 6A cabling, fiber backbone, rack, patch panels and certification.",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(limit = 3): Project[] {
  const featured = projects.filter((p) => p.featured);
  return (featured.length >= limit ? featured : projects).slice(0, limit);
}
