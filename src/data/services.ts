/**
 * Service catalogue — the single source of truth for the Services dropdown,
 * the /services hub, the ten /services/[slug] pages, the footer and the sitemap.
 *
 * The copy for Roofing, Waterproofing, Sheet Metal, Glazing, Repairs &
 * Maintenance and Sustainable Systems follows the company's own descriptions.
 * Flooring, Plumbing, Electrical and Data & Telecom Cabling were supplied as
 * titles only, so their copy is written from general commercial-contractor
 * practice and should be reviewed by the company before launch.
 */

export type ServiceIcon =
  | "roofing"
  | "waterproofing"
  | "sheet-metal"
  | "glazing"
  | "repairs"
  | "sustainable"
  | "flooring"
  | "plumbing"
  | "electrical"
  | "cabling";

export type Service = {
  slug: string;
  name: string;
  /** Menu / card label when it should be shorter than the page name */
  shortName?: string;
  /** The page's single <h1> */
  headline: string;
  /** Card and hub description (one or two sentences) */
  excerpt: string;
  icon: ServiceIcon;
  image: string;
  imageAlt: string;
  overview: string[];
  capabilities: { title: string; description: string }[];
  industries: string[];
  faqs: { question: string; answer: string }[];
  seo: { title: string; description: string };
  /** Slugs of related services shown at the bottom of the page */
  related: string[];
};

export const services: Service[] = [
  {
    slug: "roofing",
    name: "Roofing",
    headline: "Commercial Roofing Contractor in Los Angeles & the San Fernando Valley",
    excerpt:
      "Built-up, single-ply, modified bitumen, polyurethane foam, metal and coating systems — installed, repaired and maintained by factory-trained Union crews.",
    icon: "roofing",
    image: "/images/services/roofing.jpg",
    imageAlt: "Placeholder photo for commercial roofing installation by A2M Construction",
    overview: [
      "A2M Construction installs, repairs and maintains complete commercial roofing systems for buildings across Los Angeles and the San Fernando Valley. Our factory-trained Union craftsmen and women work with built-up roofing, single-ply membranes, modified bitumen, polyurethane foam, metal roofing and protective coating systems, selecting the system that fits each building's structure, occupancy and budget.",
      "Because the roof is the first line of defense for the entire building envelope, we bring the same discipline to every roofing project that we bring to waterproofing and sheet metal: careful substrate preparation, properly engineered insulation and drainage, and metal work fabricated in our own shop so that every edge, curb and penetration is terminated correctly.",
      "Beyond conventional roofing, we design and install green (vegetated) roofs and roof-mounted solar power systems, and we help owners plan cool-roof and energy-saving upgrades that reduce cooling costs and support compliance with California energy requirements.",
    ],
    capabilities: [
      {
        title: "Built-up roofing",
        description:
          "Multi-ply hot and cold-applied systems that deliver proven redundancy and a long service life on low-slope commercial roofs.",
      },
      {
        title: "Single-ply membranes",
        description:
          "TPO, PVC and EPDM membranes for large low-slope roofs, installed with factory-fabricated flashings and metal terminations.",
      },
      {
        title: "Modified bitumen",
        description:
          "Torch-applied, cold-applied and self-adhered systems for roofs that see foot traffic, rooftop equipment or demanding conditions.",
      },
      {
        title: "Polyurethane foam",
        description:
          "Seamless sprayed polyurethane foam with protective coatings — ideal for roofs with complex shapes, irregular substrates or many penetrations.",
      },
      {
        title: "Metal roofing",
        description:
          "Standing seam and architectural metal roofs, fabricated and installed by our own sheet metal division.",
      },
      {
        title: "Coating systems",
        description:
          "Elastomeric and reflective coatings that restore aging roofs, seal seams and extend service life without a full tear-off.",
      },
      {
        title: "Green (vegetated) roofs",
        description:
          "Complete vegetated roof assemblies with root-resistant waterproofing, drainage layers, growing media and planting.",
      },
      {
        title: "Roof-mounted solar power systems",
        description:
          "Roof-integrated solar installations coordinated with the roofing work so that penetrations, warranties and schedules are handled by one contractor.",
      },
      {
        title: "Insulation, taper and drainage",
        description:
          "Rigid insulation, tapered systems, crickets, drains, scuppers and gutters that move water off the roof efficiently.",
      },
      {
        title: "Curbs, skylights and penetrations",
        description:
          "Equipment curbs, skylight openings, pipes and supports flashed with in-house sheet metal and compatible sealants.",
      },
    ],
    industries: [
      "Office buildings and retail centers",
      "Warehouses, distribution and manufacturing facilities",
      "Schools, universities, hospitals and civic buildings",
      "Hotels, apartments and mixed-use developments",
      "Local, State and Federal public works",
    ],
    faqs: [
      {
        question: "Which commercial roofing system is right for my building?",
        answer:
          "The right system depends on the roof slope, structural capacity, foot traffic, rooftop equipment, energy goals and budget. Single-ply membranes are common on large low-slope roofs, built-up and modified bitumen systems offer proven multi-ply redundancy, and polyurethane foam works well on roofs with complex shapes. Our team inspects the existing roof and recommends the system that delivers the longest service life for your investment.",
      },
      {
        question: "Do you handle both re-roofing and new construction?",
        answer:
          "Yes. A2M Construction works on new construction, tenant improvements, roof recoveries and complete tear-off re-roofs, and our Roof Service Department handles repairs and preventive maintenance after the project is finished.",
      },
      {
        question: "Can you install solar on our existing roof?",
        answer:
          "We install roof-mounted solar power systems and can coordinate the roofing and solar work as a single project, so the roof warranty and every penetration for the mounting system are handled by one contractor.",
      },
      {
        question: "Which areas do you serve?",
        answer:
          "Our office is in Encino, California, and we serve commercial, industrial, institutional and public works clients throughout Los Angeles and the San Fernando Valley.",
      },
    ],
    seo: {
      title: "Commercial Roofing Contractor in Los Angeles | A2M",
      description:
        "Commercial roofing contractor in Los Angeles: built-up, single-ply, modified bitumen, foam, metal and coating systems by factory-trained Union crews.",
    },
    related: ["repairs-maintenance", "sheet-metal", "sustainable-energy", "waterproofing"],
  },
  {
    slug: "waterproofing",
    name: "Waterproofing",
    headline: "Commercial Waterproofing Contractor in Los Angeles",
    excerpt:
      "Below-grade, between-slab and deck waterproofing, window caulking, cold joints, parking structures, plaza decks, subterranean garages and expansion joints.",
    icon: "waterproofing",
    image: "/images/services/waterproofing.jpg",
    imageAlt: "Placeholder photo for waterproofing application by A2M Construction",
    overview: [
      "Water intrusion is one of the most expensive problems a building owner can face, and it rarely stays confined to one spot. A2M Construction provides complete waterproofing services for commercial, industrial, institutional and public works buildings — below grade, between slabs, on walls and decks, and at every joint, crack and penetration where water finds its way in.",
      "Our crews install fluid-applied and sheet membrane systems in parking structures, on parking and plaza decks, and in subterranean garages, where traffic, vibration and standing water demand durable protection. We also handle the details that keep a building dry: caulking windows, treating cold joints and installing expansion joints that absorb movement without splitting the membrane.",
      "Working as one building envelope contractor for roofing, waterproofing, sheet metal and glazing lets us coordinate the transitions between systems, which is exactly where most leaks begin.",
    ],
    capabilities: [
      {
        title: "Below-grade waterproofing",
        description:
          "Blind-side and positive-side membranes for foundations, retaining walls, elevator pits and below-grade structures.",
      },
      {
        title: "Between-slab waterproofing",
        description:
          "Horizontal membranes for split-level slabs, planters and promenade decks where water must be stopped between structural levels.",
      },
      {
        title: "Wall waterproofing",
        description:
          "Fluid-applied and sheet membranes, air barriers and drainage composites on vertical surfaces.",
      },
      {
        title: "Deck waterproofing",
        description:
          "Pedestrian and vehicular traffic coatings for balconies, walkways, stairs and plaza decks.",
      },
      {
        title: "Window caulking and sealants",
        description:
          "Removal and replacement of failed perimeter sealants around windows, curtain walls and joints.",
      },
      {
        title: "Cold joint treatment",
        description:
          "Sealing and waterproofing of cold joints where new concrete meets old, a common path for water entry.",
      },
      {
        title: "Parking structures and parking decks",
        description:
          "Traffic-bearing membranes, crack repair and drainage improvements for structured parking.",
      },
      {
        title: "Plaza decks and promenades",
        description:
          "Waterproofing under pavers, topping slabs and finishes on elevated pedestrian decks.",
      },
      {
        title: "Subterranean garages",
        description:
          "Waterproofing and crack injection for underground garages, ramps and retaining walls.",
      },
      {
        title: "Expansion joints",
        description:
          "Supply and installation of expansion joint systems that accommodate building movement while staying watertight.",
      },
    ],
    industries: [
      "Parking structures and subterranean garages",
      "Office buildings and retail centers",
      "Schools, universities, hospitals and civic buildings",
      "Hotels, apartments and mixed-use developments",
      "Local, State and Federal public works",
    ],
    faqs: [
      {
        question: "What are the signs that a building needs waterproofing repairs?",
        answer:
          "Efflorescence, staining or damp spots on concrete, peeling paint, rusting reinforcing steel, cracked or bubbling coatings, and water entering below-grade spaces after rain are all signs that a waterproofing system is failing. Because water travels, the visible damage is often far from the entry point, so an inspection by an experienced waterproofing contractor is the best first step.",
      },
      {
        question: "Do you waterproof parking structures and plaza decks?",
        answer:
          "Yes. Parking structures, parking decks, plaza decks and subterranean garages are core parts of our waterproofing work, including traffic-bearing membranes, expansion joints and drainage details.",
      },
      {
        question: "Can a section of a waterproofing system be repaired, or does the whole area need replacement?",
        answer:
          "It depends on the condition of the system. Isolated failures can often be repaired, but when a membrane has reached the end of its service life a section repair simply moves the leak. We evaluate the entire area and recommend the most cost-effective approach.",
      },
    ],
    seo: {
      title: "Waterproofing Services in Los Angeles | A2M Construction",
      description:
        "Commercial waterproofing contractor in Los Angeles for below-grade, decks, parking structures, plaza decks, garages, caulking and expansion joints.",
    },
    related: ["roofing", "glazing", "sheet-metal", "repairs-maintenance"],
  },
  {
    slug: "sheet-metal",
    name: "Sheet Metal",
    headline: "Sheet Metal Fabrication & Installation in Los Angeles",
    excerpt:
      "General, roof-related and architectural sheet metal fabricated in our own shop, plus composite, insulated, standing seam and corrugated wall panel systems.",
    icon: "sheet-metal",
    image: "/images/services/sheet-metal.jpg",
    imageAlt: "Placeholder photo for sheet metal fabrication by A2M Construction",
    overview: [
      "Sheet metal is what turns a roof or wall assembly into a finished, weather-tight building envelope. A2M Construction fabricates general, roof-related and architectural sheet metal in our own shop, giving us control over dimensions, finishes and lead times that contractors who outsource their metal cannot match.",
      "Our factory-trained Union sheet metal mechanics produce copings, gravel stops, edge metal, gutters, downspouts, flashings, counterflashings, curbs, equipment screens and custom trim for roofing and waterproofing projects, as well as architectural features such as column covers, fascia, soffits and cornices.",
      "We also install wall panel systems — composite, insulated, standing seam and corrugated panels — in aluminum, zinc and other metals and finishes for new construction, additions and recladding projects.",
    ],
    capabilities: [
      {
        title: "Roof-related sheet metal",
        description:
          "Copings, gravel stops, edge metal, fascia, flashings and counterflashings fabricated to match each roof system.",
      },
      {
        title: "Gutters, downspouts and scuppers",
        description:
          "Custom-formed drainage components in sizes and profiles that fit the building, not a catalogue.",
      },
      {
        title: "Equipment curbs and screens",
        description:
          "Curbs, supports and architectural screens for rooftop units, skylights and solar arrays.",
      },
      {
        title: "Architectural sheet metal",
        description:
          "Column covers, cornices, soffits, trim, fascia and decorative elements for building exteriors.",
      },
      {
        title: "Composite wall panel systems",
        description:
          "Fabrication and installation of composite metal panels for modern rainscreen facades.",
      },
      {
        title: "Insulated metal panels",
        description:
          "Insulated panels that combine envelope, insulation and finish in a single installed system.",
      },
      {
        title: "Standing seam panels",
        description:
          "Standing seam roof and wall panels rolled and formed to length for a continuous, low-maintenance finish.",
      },
      {
        title: "Corrugated panels",
        description:
          "Corrugated metal wall and roof panels for industrial, institutional and commercial buildings.",
      },
      {
        title: "Metals and finishes",
        description:
          "Aluminum, galvanized and painted steel, stainless steel, zinc and other metals with premium finishes.",
      },
      {
        title: "Custom profiles and match-to-existing",
        description:
          "Replication of existing profiles and finishes for repairs, additions and historic buildings.",
      },
    ],
    industries: [
      "Commercial office and retail buildings",
      "Industrial and warehouse facilities",
      "Schools, universities and hospitals",
      "Local, State and Federal public works",
      "Renovation and recladding projects",
    ],
    faqs: [
      {
        question: "Why does it matter that your sheet metal is fabricated in your own shop?",
        answer:
          "Fabricating in-house means our crews measure, fabricate and install the metal as one continuous process. Dimensions match the field conditions, custom profiles are possible, finishes are consistent, and schedule changes do not depend on a third-party shop.",
      },
      {
        question: "Which metals and finishes do you work with?",
        answer:
          "We fabricate in aluminum, galvanized and painted steel, stainless steel, zinc and other metals, with premium fluoropolymer (PVDF) factory finishes, anodized and bare-metal options.",
      },
      {
        question: "Can you match existing sheet metal on an older building?",
        answer:
          "Yes. We can replicate existing profiles and match finishes so that repairs and additions blend with the original architecture.",
      },
    ],
    seo: {
      title: "Sheet Metal Services in Los Angeles | A2M Construction",
      description:
        "Sheet metal fabrication in our own Los Angeles shop: roof metal, copings, gutters, architectural metal, composite, insulated and standing seam panels.",
    },
    related: ["roofing", "waterproofing", "glazing", "sustainable-energy"],
  },
  {
    slug: "glazing",
    name: "Glazing",
    headline: "Commercial Glazing & Window Systems in Los Angeles",
    excerpt:
      "Commercial operable and fixed windows, storefronts, spider systems, ribbon walls, curtain walls, atriums and skylights for new construction and replacement projects.",
    icon: "glazing",
    image: "/images/services/glazing.jpg",
    imageAlt: "Placeholder photo for commercial glazing systems by A2M Construction",
    overview: [
      "Glazing is the most visible part of the building envelope and one of the most demanding: it must stop water and air, resist wind and seismic movement, manage solar heat and look right for decades. A2M Construction installs commercial operable and fixed windows, storefronts, spider systems, ribbon walls, curtain walls, atriums and skylights for commercial, industrial, institutional and public works projects.",
      "Our glazing work integrates directly with our waterproofing and sheet metal divisions, so the flashings, sealants and transition details around every opening are installed by one coordinated team rather than several contractors who each point at the other.",
      "From replacing single-pane windows in an occupied office building to enclosing a new atrium, we plan the work around building occupants, keep the site safe and weather-tight at the end of every day, and finish with a fully tested, weathertight assembly.",
    ],
    capabilities: [
      {
        title: "Commercial operable windows",
        description:
          "Aluminum and steel operable windows for offices, schools, hospitals and public buildings.",
      },
      {
        title: "Fixed windows and window walls",
        description:
          "Fixed glazing for window replacements, infill panels and full window-wall replacements.",
      },
      {
        title: "Storefront systems",
        description:
          "Framed storefront glazing for retail, lobbies and ground-floor applications.",
      },
      {
        title: "Spider glazing systems",
        description:
          "Structural glass with stainless steel fittings for transparent facades, entrances and feature walls.",
      },
      {
        title: "Ribbon walls",
        description:
          "Continuous bands of glazing for modern facades and window replacements.",
      },
      {
        title: "Curtain walls",
        description:
          "Stick-built and unitized curtain wall systems engineered for multi-story applications.",
      },
      {
        title: "Atriums",
        description:
          "Glazed atrium enclosures and roofs for commercial and institutional buildings.",
      },
      {
        title: "Skylights",
        description:
          "Skylights and rooftop glazing, integrated with roofing and waterproofing by the same team.",
      },
      {
        title: "Glass replacement and repairs",
        description:
          "Broken glass replacement, sealant renewal and hardware service for existing systems.",
      },
      {
        title: "Perimeter waterproofing",
        description:
          "Flashings, sheet metal and sealants around every opening, coordinated with the building envelope.",
      },
    ],
    industries: [
      "Office buildings and corporate campuses",
      "Retail centers and showrooms",
      "Schools, universities and libraries",
      "Hospitals and medical facilities",
      "Hotels and mixed-use developments",
      "Local, State and Federal public works",
    ],
    faqs: [
      {
        question: "What is the difference between a storefront and a curtain wall?",
        answer:
          "Storefront systems are low-rise, site-assembled framing typically used for ground-floor retail and entrances. Curtain walls are engineered for multi-story applications, handle greater wind and movement loads and are usually assembled from larger units. Both can appear on the same building, and we help you choose the right system for each elevation.",
      },
      {
        question: "Can you replace windows in an occupied building?",
        answer:
          "Yes. Phased window replacement is common on occupied offices, schools and hospitals. We schedule the work in zones, keep each opening weather-tight at the end of the day and coordinate with building management to minimize disruption.",
      },
      {
        question: "What are spider glazing systems?",
        answer:
          "Spider systems use stainless steel fittings to hold glass panels together with minimal framing, creating open, transparent facades, atriums and entrances. They demand precise engineering and installation, which is why they are usually specified for signature architectural projects.",
      },
    ],
    seo: {
      title: "Glazing Services in Los Angeles | A2M Construction",
      description:
        "Commercial glazing contractor in Los Angeles: storefronts, curtain walls, windows, spider systems, ribbon walls, atriums, skylights and glass replacement.",
    },
    related: ["sheet-metal", "waterproofing", "roofing", "sustainable-energy"],
  },
  {
    slug: "repairs-maintenance",
    name: "Repairs & Maintenance",
    shortName: "Repairs & Maintenance",
    headline: "Roof Repairs, Emergency Leak Service & Roof Maintenance in Los Angeles",
    excerpt:
      "Our dedicated Roof Service Department handles emergency leak calls, roof repairs, small roofing projects and a comprehensive roof asset management program.",
    icon: "repairs",
    image: "/images/services/repairs-maintenance.jpg",
    imageAlt: "Placeholder photo for roof service technicians by A2M Construction",
    overview: [
      "A2M Construction maintains a dedicated Roof Service Department staffed by versatile technicians who handle emergency leak calls, roof repairs and small roofing projects for buildings throughout Los Angeles and the San Fernando Valley. When water is coming in, you need a crew that answers the phone, finds the source and fixes it correctly.",
      "Our service technicians work on every type of commercial roof we install — built-up, single-ply, modified bitumen, polyurethane foam, metal and coated systems — as well as the sheet metal, flashings, skylights and penetrations where leaks usually start. Repairs range from a single troubled area to partial replacement of an aging section.",
      "For owners and facility managers with multiple buildings, our comprehensive roof asset management program pairs scheduled inspections and preventive maintenance with prioritized repair budgets, so roofs are repaired before small problems become interior damage.",
    ],
    capabilities: [
      {
        title: "Emergency leak response",
        description:
          "Rapid response to active leaks: contain the water, find the entry point and make a durable repair.",
      },
      {
        title: "Leak detection and roof repairs",
        description:
          "Repairs to seams, flashings, penetrations, drains and membranes on every commercial roof type.",
      },
      {
        title: "Small roofing projects",
        description:
          "Roof sections, additions, walkway pads, re-roofs and tenant improvement work that larger firms will not schedule.",
      },
      {
        title: "Seam, flashing and penetration repairs",
        description:
          "Re-seaming, re-flashing and resealing of the details where most roof leaks originate.",
      },
      {
        title: "Coating restoration",
        description:
          "Elastomeric and reflective coatings that extend the life of an aging roof.",
      },
      {
        title: "Preventive maintenance",
        description:
          "Scheduled cleaning of drains, gutters and scuppers, minor repairs and condition reporting.",
      },
      {
        title: "Roof asset management program",
        description:
          "Inspection schedules, condition reports and prioritized repair budgets across an entire portfolio.",
      },
      {
        title: "Skylight and metal repairs",
        description:
          "Sheet metal and glazing repairs completed by our own divisions rather than subcontractors.",
      },
    ],
    industries: [
      "Office buildings and property management portfolios",
      "Retail centers and shopping plazas",
      "Schools and school districts",
      "Hospitals and clinics",
      "Industrial facilities and warehouses",
      "Local, State and Federal public works facilities",
    ],
    faqs: [
      {
        question: "What should I do when my commercial roof starts leaking?",
        answer:
          "Protect interior assets, contain the water and call (818) 995-9459. Avoid walking on a wet roof. Our Roof Service Department will locate the entry point, make the necessary repair and advise you if the roof shows signs of wider failure that should be addressed with a planned project.",
      },
      {
        question: "Do you offer ongoing roof maintenance?",
        answer:
          "Yes. Our roof asset management program provides scheduled inspections, preventive maintenance, cleaning of drains and gutters, and prioritized repair recommendations, which is the most effective way to extend roof life and avoid emergency costs.",
      },
      {
        question: "Can you repair a roof that another contractor installed?",
        answer:
          "Yes. Our technicians repair and maintain all common commercial roofing systems regardless of who originally installed them.",
      },
    ],
    seo: {
      title: "Roof Repairs & Maintenance in Los Angeles, CA | A2M",
      description:
        "Roof repairs, emergency leak service and roof maintenance in Los Angeles by A2M's dedicated Roof Service Department. Call the office: (818) 995-9459.",
    },
    related: ["roofing", "sustainable-energy", "waterproofing", "glazing"],
  },
  {
    slug: "sustainable-energy",
    name: "Sustainable / Energy Saving Systems",
    shortName: "Sustainable & Energy-Saving Systems",
    headline: "Sustainable & Energy-Saving Roofing Systems in Los Angeles",
    excerpt:
      "Cool roofs, green (vegetated) roof systems, daylighting and solar power installations that cut energy costs and support California efficiency goals.",
    icon: "sustainable",
    image: "/images/services/sustainable-energy.jpg",
    imageAlt: "Placeholder photo for a cool roof with rooftop solar by A2M Construction",
    overview: [
      "Energy efficiency is no longer optional for California buildings. A2M Construction designs and installs sustainable, energy-saving systems as part of the building envelope: cool roofs that reflect sunlight, green (vegetated) roofs that insulate and manage stormwater, daylighting that brings natural light deep into a building, and roof-mounted solar power installations that turn unused roof area into an asset.",
      "Because these systems live on the roof, they must be integrated with the roofing and waterproofing from day one. Our crews install the membrane, the insulation, the mounting and the vegetation or glazing as one engineered assembly, so the energy upgrade never compromises the envelope that protects the building.",
      "Whether you are pursuing code compliance, reducing cooling loads or making a visible commitment to sustainability, we help you choose the combination of systems that pays back.",
    ],
    capabilities: [
      {
        title: "Cool roofs",
        description:
          "Highly reflective membranes and coatings that lower roof surface temperatures and reduce cooling demand.",
      },
      {
        title: "Green (vegetated) roof systems",
        description:
          "Complete vegetated roof assemblies: waterproofing, root barriers, drainage, growing media and planting.",
      },
      {
        title: "Daylighting",
        description:
          "Skylights and daylighting systems that cut electric lighting costs in warehouses, schools and commercial interiors.",
      },
      {
        title: "Roof-mounted solar power installations",
        description:
          "Solar arrays installed on new or existing roofs with properly flashed mounting and coordinated electrical work.",
      },
      {
        title: "Insulation upgrades",
        description:
          "Rigid and tapered insulation that improves the thermal performance of the roof assembly.",
      },
      {
        title: "Solar-ready roof preparation",
        description:
          "Roof repairs and replacements planned so the roof outlasts the solar array mounted on it.",
      },
    ],
    industries: [
      "Warehouses and distribution centers",
      "Schools, universities and public facilities",
      "Office buildings and retail centers",
      "Hospitals and institutional campuses",
      "Local, State and Federal public works",
    ],
    faqs: [
      {
        question: "What is a cool roof and how does it save energy?",
        answer:
          "A cool roof uses reflective membranes or coatings to bounce more sunlight and absorb less heat than a standard roof. On a low-slope commercial building this can lower roof surface temperatures significantly, reduce cooling demand and improve comfort in top-floor spaces.",
      },
      {
        question: "What are the benefits of a green roof?",
        answer:
          "A vegetated roof insulates the building, reduces stormwater runoff, extends membrane life by shielding it from UV and temperature swings, and can provide usable green space. It requires a robust waterproofing layer and careful drainage design, which is why it should be installed by a building envelope contractor.",
      },
      {
        question: "Can solar panels be installed on any commercial roof?",
        answer:
          "Most low-slope commercial roofs can carry a solar array, but the roof should have enough remaining service life to outlast the panels, and the mounting system must be flashed correctly. We evaluate the roof first and, when needed, repair or replace it before the solar goes on.",
      },
    ],
    seo: {
      title: "Sustainable Roofing & Solar in Los Angeles, CA | A2M",
      description:
        "Cool roofs, green vegetated roofs, daylighting and roof-mounted solar power installations in Los Angeles. Energy-saving building envelope systems.",
    },
    related: ["roofing", "repairs-maintenance", "glazing", "sheet-metal"],
  },
  {
    slug: "flooring",
    name: "Flooring",
    headline: "Commercial Flooring Services in Los Angeles",
    excerpt:
      "Commercial and industrial flooring installation, repair and replacement for offices, retail, institutional and public works facilities.",
    icon: "flooring",
    image: "/images/services/flooring.jpg",
    imageAlt: "Placeholder photo for commercial flooring installation by A2M Construction",
    overview: [
      "Flooring takes more abuse than any other surface in a building, and in commercial and industrial facilities it has to do so while meeting safety, hygiene and maintenance requirements. A2M Construction installs and replaces commercial flooring for offices, retail spaces, warehouses, schools, hospitals and public facilities across Los Angeles and the San Fernando Valley.",
      "Our crews prepare the substrate properly — repairing concrete, addressing moisture and leveling uneven slabs — because the performance of any floor covering depends on the surface beneath it. We then install the system specified for the space, from resilient and tile finishes in occupied interiors to heavy-duty coatings in industrial and back-of-house areas.",
      "As a full building envelope and construction contractor, we can combine flooring work with plumbing, electrical, waterproofing and other trades in a single coordinated project, reducing the number of contractors on site and the chance of schedule conflicts.",
    ],
    capabilities: [
      {
        title: "Concrete preparation, repair and leveling",
        description:
          "Grinding, patching, crack repair and self-leveling underlayments that give the finish a sound base.",
      },
      {
        title: "Moisture mitigation",
        description:
          "Moisture vapor barriers for slabs on grade that protect adhesives and coatings from failure.",
      },
      {
        title: "Resinous floor coatings",
        description:
          "Epoxy and urethane coatings for kitchens, laboratories, warehouses and other demanding spaces.",
      },
      {
        title: "Sealed and polished concrete",
        description:
          "Densified and polished concrete for retail, industrial and modern commercial interiors.",
      },
      {
        title: "Tile and stone",
        description:
          "Quarry, porcelain and ceramic tile for restrooms, lobbies, kitchens and public areas.",
      },
      {
        title: "Resilient flooring",
        description:
          "Vinyl composite tile, luxury vinyl plank and sheet goods for offices, schools and healthcare.",
      },
      {
        title: "Safety and specialty flooring",
        description:
          "Entrance matting, rubber, anti-static and slip-resistant flooring for specialized areas.",
      },
      {
        title: "Base and transitions",
        description:
          "Wall base, trim, thresholds and transition strips for a complete, finished installation.",
      },
      {
        title: "Demolition and removal",
        description:
          "Removal and disposal of existing flooring, adhesives and underlayments.",
      },
    ],
    industries: [
      "Office buildings and corporate interiors",
      "Retail centers and restaurants",
      "Schools, universities and libraries",
      "Hospitals, clinics and laboratories",
      "Warehouses and industrial facilities",
      "Local, State and Federal public works",
    ],
    faqs: [
      {
        question: "Which flooring is best for a commercial or industrial space?",
        answer:
          "It depends on traffic, loads, moisture, cleaning requirements and budget. Resinous coatings and polished concrete suit warehouses and industrial kitchens, tile performs well in restrooms and laboratories, and resilient flooring is a durable choice for offices, schools and healthcare. We evaluate the space and recommend a system accordingly.",
      },
      {
        question: "Do you work in occupied buildings?",
        answer:
          "Yes. We phase flooring projects so sections of a facility remain in use, and we schedule noisy or dusty demolition and preparation during off-hours when needed.",
      },
      {
        question: "Why is floor preparation so important?",
        answer:
          "Most flooring failures come from the slab, not the finish: moisture vapor, cracks, curling and contamination all cause coatings and adhesives to fail. Proper preparation is the difference between a floor that lasts and one that needs replacing in two years.",
      },
    ],
    seo: {
      title: "Commercial Flooring Services in Los Angeles, CA | A2M",
      description:
        "Commercial flooring contractor in Los Angeles for offices, retail, schools and public facilities: concrete prep, coatings, tile and resilient flooring.",
    },
    related: ["plumbing", "electrical", "waterproofing", "data-telecom-cabling"],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    headline: "Commercial Plumbing Services in Los Angeles",
    excerpt:
      "Commercial plumbing repair, replacement and new installation for offices, retail, institutional and public works facilities, coordinated with your other trades.",
    icon: "plumbing",
    image: "/images/services/plumbing.jpg",
    imageAlt: "Placeholder photo for commercial plumbing work by A2M Construction",
    overview: [
      "Plumbing problems in a commercial building interrupt business, damage property and create liability. A2M Construction provides commercial plumbing services — repair, replacement and new installation — for offices, retail centers, schools, hospitals, warehouses and public facilities throughout Los Angeles and the San Fernando Valley.",
      "Our plumbers work alongside our roofing, waterproofing and general construction crews, which is a real advantage when a project involves multiple systems: a restroom remodel, a tenant improvement, a leak that traces back to a roof drain, or a deck waterproofing project where the drains must be relocated.",
      "From a failing water heater to a complete repipe, we size the work to the building and keep the facility operating while the job is done.",
    ],
    capabilities: [
      {
        title: "Plumbing repair and troubleshooting",
        description:
          "Diagnosis and repair of leaks, clogs, pressure problems and failing fixtures in occupied buildings.",
      },
      {
        title: "Fixture replacement",
        description:
          "Restroom, break room and laboratory fixtures replaced with efficient, code-compliant models.",
      },
      {
        title: "Water heater and boiler replacement",
        description:
          "Removal and replacement of commercial water heating equipment.",
      },
      {
        title: "Backflow prevention",
        description:
          "Installation and replacement of backflow prevention devices.",
      },
      {
        title: "Domestic water repiping",
        description:
          "Replacement of aging domestic water piping in commercial and institutional buildings.",
      },
      {
        title: "Drain piping",
        description:
          "Sanitary and storm drain piping, including roof drain and area drain connections.",
      },
      {
        title: "Gas piping",
        description:
          "Gas piping for commercial kitchens, equipment and heating systems.",
      },
      {
        title: "New construction and tenant improvements",
        description:
          "Complete plumbing installations for new builds, remodels and tenant improvement projects.",
      },
    ],
    industries: [
      "Office buildings and retail centers",
      "Restaurants and commercial kitchens",
      "Schools, universities and hospitals",
      "Warehouses and industrial facilities",
      "Local, State and Federal public works",
    ],
    faqs: [
      {
        question: "Do you handle small plumbing repairs or only large projects?",
        answer:
          "Both. Our plumbers take on everything from fixture and water heater replacement to complete repipes and plumbing for new construction and tenant improvements.",
      },
      {
        question: "Can you work with our other construction trades?",
        answer:
          "Yes. Because A2M Construction is a full building envelope and construction contractor, our plumbing work can be coordinated with roofing, waterproofing, flooring and electrical work in a single project schedule.",
      },
      {
        question: "Are you available for urgent plumbing problems?",
        answer:
          "Call our office at (818) 995-9459 and we will schedule the earliest available visit. For active water intrusion, our Roof Service Department can also determine whether the source is the roof, a drain or the plumbing system.",
      },
    ],
    seo: {
      title: "Commercial Plumbing Contractor in Los Angeles | A2M",
      description:
        "Commercial plumbing contractor in Los Angeles for repair, replacement and new installation in offices, retail, schools, hospitals and public works.",
    },
    related: ["flooring", "electrical", "waterproofing", "repairs-maintenance"],
  },
  {
    slug: "electrical",
    name: "Electrical",
    headline: "Commercial Electrical Services in Los Angeles",
    excerpt:
      "Commercial electrical installation, upgrades and repairs — lighting, panels, wiring and controls — for commercial, institutional and public works facilities.",
    icon: "electrical",
    image: "/images/services/electrical.jpg",
    imageAlt: "Placeholder photo for commercial electrical work by A2M Construction",
    overview: [
      "Modern commercial buildings depend on electrical systems that are safe, adequate for today's loads and efficient to operate. A2M Construction provides commercial electrical services — installation, upgrades and repair — for offices, retail centers, warehouses, schools, hospitals and public facilities in Los Angeles and the San Fernando Valley.",
      "Our electricians handle lighting retrofits, panel and distribution upgrades, wiring for equipment and tenant improvements, and the controls that tie lighting and mechanical systems together. On roofing and building envelope projects, we also take care of the electrical side of rooftop equipment, skylights and solar-ready circuits.",
      "Coordinating electrical work with our other trades means fewer contractors on site, a cleaner schedule and a single point of responsibility.",
    ],
    capabilities: [
      {
        title: "Lighting installation and LED retrofits",
        description:
          "Interior and exterior lighting upgrades that cut energy and maintenance costs.",
      },
      {
        title: "Parking structure and site lighting",
        description:
          "Lighting for parking structures, walkways, loading areas and building perimeters.",
      },
      {
        title: "Panel and distribution upgrades",
        description:
          "Electrical panels, feeders and distribution equipment sized for modern commercial loads.",
      },
      {
        title: "Equipment and machinery wiring",
        description:
          "Circuits, disconnects and connections for commercial and industrial equipment.",
      },
      {
        title: "Tenant improvement electrical",
        description:
          "Complete electrical work for office, retail and medical tenant improvements.",
      },
      {
        title: "Lighting controls",
        description:
          "Occupancy sensors, timers, daylight controls and building management integration.",
      },
      {
        title: "EV charging infrastructure",
        description:
          "Circuits and raceways to prepare parking areas for electric vehicle charging.",
      },
      {
        title: "Troubleshooting and repair",
        description:
          "Diagnosis and repair of electrical faults, outages and nuisance problems.",
      },
    ],
    industries: [
      "Office buildings and retail centers",
      "Warehouses and industrial facilities",
      "Schools, universities and hospitals",
      "Hotels and mixed-use developments",
      "Local, State and Federal public works",
    ],
    faqs: [
      {
        question: "Can you upgrade the electrical system in an older commercial building?",
        answer:
          "Yes. Many Los Angeles area commercial buildings were wired for a fraction of today's loads. We evaluate the existing service and distribution, then upgrade panels, feeders and circuits so the building can support modern equipment safely.",
      },
      {
        question: "Do you handle lighting retrofits for parking structures?",
        answer:
          "Yes. Parking structure lighting is one of the most common retrofits we perform, improving safety while reducing energy and maintenance costs at the same time.",
      },
      {
        question: "Can electrical work be combined with a roofing or construction project?",
        answer:
          "Yes. Rooftop units, skylights, solar arrays and signage all require electrical work, and because we perform both, the project is coordinated on a single schedule.",
      },
    ],
    seo: {
      title: "Commercial Electrical Services in Los Angeles | A2M",
      description:
        "Commercial electrical contractor in Los Angeles: lighting retrofits, panel upgrades, tenant improvement wiring, controls and repairs for commercial buildings.",
    },
    related: ["data-telecom-cabling", "plumbing", "sustainable-energy", "flooring"],
  },
  {
    slug: "data-telecom-cabling",
    name: "Data & Telecom Cabling",
    headline: "Data & Telecom Cabling Services in Los Angeles",
    excerpt:
      "Structured cabling, fiber optic and low-voltage installation for commercial, institutional and public works facilities — tested, labeled and documented.",
    icon: "cabling",
    image: "/images/services/data-telecom-cabling.jpg",
    imageAlt: "Placeholder photo for structured cabling installation by A2M Construction",
    overview: [
      "Every commercial building depends on its network, and the cabling behind it is the foundation. A2M Construction installs structured copper and fiber optic cabling, patch panels, racks and telecommunications rooms for offices, schools, warehouses, hospitals and public facilities across Los Angeles and the San Fernando Valley.",
      "Our low-voltage technicians work with your IT team or telecom provider to design a cabling layout that supports today's bandwidth and tomorrow's growth, then install it cleanly, label every outlet and test and certify every link.",
      "Because cabling is part of the building's infrastructure, we coordinate it with the electrical, flooring and construction work on the same project, so pathways, raceways and outlets land where they belong the first time.",
    ],
    capabilities: [
      {
        title: "Structured cabling",
        description:
          "Cat 5e, Cat 6 and Cat 6A horizontal and backbone cabling installed to industry standards.",
      },
      {
        title: "Fiber optic cabling",
        description:
          "Single-mode and multi-mode fiber installation, termination, splicing and testing.",
      },
      {
        title: "Patch panels, racks and cabinets",
        description:
          "Equipment racks, enclosures, patch panels and cable management hardware.",
      },
      {
        title: "Telecommunications rooms",
        description:
          "Build-outs of telecom closets and data rooms, including ladder racks and power coordination.",
      },
      {
        title: "Wall jacks and faceplates",
        description:
          "Neatly labeled outlets for data, voice and video at every workstation and classroom.",
      },
      {
        title: "Wireless access point cabling",
        description:
          "Cabling and mounting for enterprise Wi-Fi access points throughout the building.",
      },
      {
        title: "Security and AV cabling",
        description:
          "Cabling for cameras, access control, intercom and audio-visual systems.",
      },
      {
        title: "Testing, certification and documentation",
        description:
          "Every link tested and labeled, with as-built documentation delivered at handover.",
      },
    ],
    industries: [
      "Office buildings and corporate campuses",
      "Schools, universities and libraries",
      "Hospitals and medical facilities",
      "Warehouses and distribution centers",
      "Local, State and Federal public works",
    ],
    faqs: [
      {
        question: "What is structured cabling?",
        answer:
          "Structured cabling is a standardized approach to a building's network wiring: a designed hierarchy of horizontal runs, patch panels, racks and backbone links that supports voice, data and video over a common infrastructure. A properly designed system makes moves, adds and changes faster and limits network downtime.",
      },
      {
        question: "Should we choose copper or fiber optic cabling?",
        answer:
          "Copper (Cat 6 / Cat 6A) is economical and ideal for workstations, Wi-Fi access points and most office devices; fiber optic cable carries far more data over longer distances and is immune to electrical interference, which makes it the standard for backbones and links between buildings and floors. Most commercial buildings use both.",
      },
      {
        question: "Can you add cabling to an occupied building?",
        answer:
          "Yes. We routinely add drops, upgrade panels and expand racks in occupied offices and facilities, scheduling noisy work after hours when necessary.",
      },
    ],
    seo: {
      title: "Data & Telecom Cabling Services in Los Angeles | A2M",
      description:
        "Data and telecom cabling contractor in Los Angeles: structured copper and fiber optic cabling, patch panels, racks and testing for commercial buildings.",
    },
    related: ["electrical", "flooring", "plumbing", "repairs-maintenance"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
