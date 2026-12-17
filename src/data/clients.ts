/**
 * Client showcase content.
 *
 * The legacy site did not publish client names, logos or testimonials, and
 * none have been invented here. The entries below are structured placeholders
 * ready to be populated: add a client `name` and `logo` (put the file under
 * /public/images/clients/) and the grid will render it in place of the
 * placeholder tile.
 */
import type { Sector } from "./site";

export type ClientLogo = {
  /** Client name shown under the logo; empty while the tile is a placeholder */
  name: string;
  sector: Sector["slug"];
  /** Path under /public, e.g. /images/clients/acme.png; empty shows a placeholder tile */
  logo: string;
  isPlaceholder: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  sector: Sector["slug"];
  isPlaceholder: boolean;
};

/** Eight placeholder tiles — two per sector. Fill in `name` and `logo` to publish. */
export const clientLogos: ClientLogo[] = [
  { name: "", sector: "commercial", logo: "", isPlaceholder: true },
  { name: "", sector: "commercial", logo: "", isPlaceholder: true },
  { name: "", sector: "industrial", logo: "", isPlaceholder: true },
  { name: "", sector: "industrial", logo: "", isPlaceholder: true },
  { name: "", sector: "institutional", logo: "", isPlaceholder: true },
  { name: "", sector: "institutional", logo: "", isPlaceholder: true },
  { name: "", sector: "public-works", logo: "", isPlaceholder: true },
  { name: "", sector: "public-works", logo: "", isPlaceholder: true },
];

export const testimonials: Testimonial[] = [
  {
    quote: "",
    name: "",
    role: "",
    company: "",
    sector: "commercial",
    isPlaceholder: true,
  },
  {
    quote: "",
    name: "",
    role: "",
    company: "",
    sector: "institutional",
    isPlaceholder: true,
  },
  {
    quote: "",
    name: "",
    role: "",
    company: "",
    sector: "public-works",
    isPlaceholder: true,
  },
];
