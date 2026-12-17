/**
 * Image manifest for every photo used on the site.
 *
 * ALL images shipped with this build are placeholders generated for layout
 * purposes. To swap in real photography by Soroush Sabzi:
 *   1. Copy the photo into /public/images/<folder>/<name>.jpg (keep the same
 *      file name, or update the path in the data file that references it), and
 *   2. Replace the alt text with a description of the real photo.
 *
 * Each data file (services.ts, projects.ts, posts.ts, site.ts, careers pages)
 * references these paths directly, so there is one place to change per image.
 *
 * The generator for the placeholders lives outside the app at
 * scripts/generate_placeholders.py in the project delivery.
 */

export type PlaceholderImage = {
  path: string;
  /** What the real photo should show */
  subject: string;
  /** Where it is used */
  usedIn: string[];
};

export const placeholderImages: PlaceholderImage[] = [
  { path: "/images/hero/hero-envelope.jpg", subject: "Commercial building envelope project", usedIn: ["Homepage hero"] },
  { path: "/images/services/roofing.jpg", subject: "Commercial roofing installation", usedIn: ["Roofing service page", "Services hub"] },
  { path: "/images/services/waterproofing.jpg", subject: "Waterproofing application", usedIn: ["Waterproofing service page", "Services hub"] },
  { path: "/images/services/sheet-metal.jpg", subject: "Sheet metal fabrication", usedIn: ["Sheet metal service page", "Services hub"] },
  { path: "/images/services/glazing.jpg", subject: "Commercial glazing system", usedIn: ["Glazing service page", "Services hub"] },
  { path: "/images/services/repairs-maintenance.jpg", subject: "Roof service technician at work", usedIn: ["Repairs & maintenance service page", "Services hub"] },
  { path: "/images/services/sustainable-energy.jpg", subject: "Cool roof with rooftop solar", usedIn: ["Sustainable systems page", "Services hub", "Homepage"] },
  { path: "/images/services/flooring.jpg", subject: "Commercial flooring installation", usedIn: ["Flooring service page", "Services hub"] },
  { path: "/images/services/plumbing.jpg", subject: "Commercial plumbing work", usedIn: ["Plumbing service page", "Services hub"] },
  { path: "/images/services/electrical.jpg", subject: "Commercial electrical work", usedIn: ["Electrical service page", "Services hub"] },
  { path: "/images/services/data-telecom-cabling.jpg", subject: "Structured cabling installation", usedIn: ["Data & telecom cabling page", "Services hub"] },
  { path: "/images/custom-design-shop.jpg", subject: "Custom design shop", usedIn: ["Homepage", "About us"] },
  { path: "/images/about-team.jpg", subject: "Factory-trained Union craftsmen at work", usedIn: ["About us"] },
  { path: "/images/about-shop.jpg", subject: "In-house sheet metal shop", usedIn: ["About us"] },
  { path: "/images/careers.jpg", subject: "Team at work", usedIn: ["Careers"] },
  { path: "/images/emergency-leak.jpg", subject: "Emergency leak response", usedIn: ["Homepage banner", "Repairs & maintenance"] },
  { path: "/images/contact-office.jpg", subject: "Encino office", usedIn: ["Contact"] },
  { path: "/images/sectors/commercial.jpg", subject: "Commercial sector project", usedIn: ["Homepage", "Clients"] },
  { path: "/images/sectors/industrial.jpg", subject: "Industrial sector project", usedIn: ["Homepage", "Clients"] },
  { path: "/images/sectors/institutional.jpg", subject: "Institutional sector project", usedIn: ["Homepage", "Clients"] },
  { path: "/images/sectors/public-works.jpg", subject: "Public works project", usedIn: ["Homepage", "Clients"] },
  { path: "/images/projects/office-reroof.jpg", subject: "Office building re-roof", usedIn: ["Projects"] },
  { path: "/images/projects/warehouse-roof.jpg", subject: "Warehouse roof recovery", usedIn: ["Projects"] },
  { path: "/images/projects/plaza-deck.jpg", subject: "Plaza deck waterproofing", usedIn: ["Projects"] },
  { path: "/images/projects/parking-garage.jpg", subject: "Subterranean garage waterproofing", usedIn: ["Projects"] },
  { path: "/images/projects/standing-seam-metal.jpg", subject: "Standing seam metal roof", usedIn: ["Projects"] },
  { path: "/images/projects/wall-panels.jpg", subject: "Architectural wall panel system", usedIn: ["Projects"] },
  { path: "/images/projects/curtain-wall.jpg", subject: "Curtain wall and storefront", usedIn: ["Projects"] },
  { path: "/images/projects/skylight.jpg", subject: "Atrium skylight replacement", usedIn: ["Projects"] },
  { path: "/images/projects/cool-roof-campus.jpg", subject: "Cool roof for a school campus", usedIn: ["Projects"] },
  { path: "/images/projects/solar-roof.jpg", subject: "Roof-mounted solar installation", usedIn: ["Projects"] },
  { path: "/images/projects/roof-asset-program.jpg", subject: "Roof asset management program", usedIn: ["Projects"] },
  { path: "/images/projects/leak-repair.jpg", subject: "Emergency leak repair", usedIn: ["Projects"] },
  { path: "/images/projects/lobby-flooring.jpg", subject: "Lobby flooring renovation", usedIn: ["Projects"] },
  { path: "/images/projects/restroom-plumbing.jpg", subject: "Restroom plumbing upgrade", usedIn: ["Projects"] },
  { path: "/images/projects/parking-lighting.jpg", subject: "Parking structure lighting", usedIn: ["Projects"] },
  { path: "/images/projects/cabling-buildout.jpg", subject: "Data cabling build-out", usedIn: ["Projects"] },
  { path: "/images/news/building-envelope.jpg", subject: "The building envelope explained", usedIn: ["News"] },
  { path: "/images/news/cool-roofs.jpg", subject: "Cool roofs and energy savings", usedIn: ["News"] },
  { path: "/images/news/roof-leak.jpg", subject: "Handling a commercial roof leak", usedIn: ["News"] },
  { path: "/images/news/green-roofs.jpg", subject: "Green roofs for commercial buildings", usedIn: ["News"] },
  { path: "/images/news/curtain-wall-vs-storefront.jpg", subject: "Curtain wall vs. storefront", usedIn: ["News"] },
  { path: "/images/news/roof-asset-management.jpg", subject: "Roof asset management", usedIn: ["News"] },
  { path: "/og/a2m-construction-og.png", subject: "Social share card", usedIn: ["Open Graph / Twitter cards"] },
];

export const photoCredit = "Photos by Soroush Sabzi";
