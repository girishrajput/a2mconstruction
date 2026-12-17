/**
 * Careers content. The open positions below are SAMPLE listings that show how
 * the cards and the application form work; replace them with real openings
 * (or set `isPlaceholder` to false) before launch.
 */

export type Position = {
  slug: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
  requirements: string[];
  isPlaceholder: boolean;
};

export const positions: Position[] = [
  {
    slug: "roof-service-technician",
    title: "Roof Service Technician",
    department: "Roof Service Department",
    type: "Full-time",
    location: "Encino, CA — job sites across Los Angeles",
    summary:
      "Handle emergency leak calls, roof repairs and small roofing projects on commercial buildings throughout Los Angeles and the San Fernando Valley.",
    requirements: [
      "Experience with built-up, single-ply, modified bitumen or coated roofing systems",
      "Comfortable working at heights on occupied commercial buildings",
      "Valid California driver's license",
      "Ability to communicate clearly with building managers and tenants",
    ],
    isPlaceholder: true,
  },
  {
    slug: "sheet-metal-mechanic",
    title: "Sheet Metal Mechanic",
    department: "Sheet Metal Shop & Field",
    type: "Full-time",
    location: "Encino, CA — shop and job sites",
    summary:
      "Fabricate and install roof-related and architectural sheet metal, from copings and gutters to wall panel systems, in our shop and on site.",
    requirements: [
      "Sheet metal fabrication experience with brakes, shears and forming equipment",
      "Ability to read shop drawings and field-measure existing conditions",
      "Welding and soldering skills a plus",
      "Willingness to work in the shop and on rooftops",
    ],
    isPlaceholder: true,
  },
  {
    slug: "waterproofing-technician",
    title: "Waterproofing Technician",
    department: "Waterproofing",
    type: "Full-time",
    location: "Encino, CA — job sites across Los Angeles",
    summary:
      "Install below-grade, deck and parking structure waterproofing systems, caulking and expansion joints on commercial and public works projects.",
    requirements: [
      "Experience with fluid-applied or sheet membrane systems",
      "Knowledge of surface preparation and concrete repair",
      "Comfortable working in subterranean garages and on decks",
      "Reliable transportation to job sites",
    ],
    isPlaceholder: true,
  },
  {
    slug: "glazing-installer",
    title: "Glazing Installer",
    department: "Glazing",
    type: "Full-time",
    location: "Encino, CA — job sites across Los Angeles",
    summary:
      "Install commercial windows, storefronts, curtain walls and skylights on new construction and replacement projects.",
    requirements: [
      "Commercial glazing or window installation experience",
      "Ability to handle large glass units safely",
      "Experience with sealants and perimeter waterproofing",
      "Comfortable working from scaffolding and lifts",
    ],
    isPlaceholder: true,
  },
  {
    slug: "project-estimator",
    title: "Project Estimator",
    department: "Estimating",
    type: "Full-time",
    location: "Encino, CA",
    summary:
      "Prepare budgets and bids for roofing, waterproofing, sheet metal and glazing projects, working with plans, specifications and field measurements.",
    requirements: [
      "Experience estimating commercial construction or building envelope work",
      "Ability to read architectural and structural drawings",
      "Strong spreadsheet and written communication skills",
      "Knowledge of Los Angeles area public works bidding a plus",
    ],
    isPlaceholder: true,
  },
];

export const careerBenefits = [
  {
    title: "Union wages and benefits",
    description:
      "A2M Construction's field teams are Union craftsmen and women, with the wages, health coverage and pension that come with Union membership.",
  },
  {
    title: "Factory training",
    description:
      "Crews are trained by roofing, waterproofing, glazing and metal manufacturers on the systems they install, so skills stay current with products and codes.",
  },
  {
    title: "A variety of projects",
    description:
      "Office towers, warehouses, schools, hospitals and public works facilities across Los Angeles — no two projects are the same.",
  },
  {
    title: "Room to grow",
    description:
      "Service technicians become foremen, shop mechanics become project leaders, and the company promotes from within as it grows.",
  },
];
