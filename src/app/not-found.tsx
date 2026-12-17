import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Page Not Found | A2M Construction Inc. in Encino, CA",
  description: "The page you are looking for could not be found. Visit the A2M Construction homepage, browse our building envelope services or contact our Encino, CA office.",
  robots: { index: false, follow: true },
};

const popularLinks = [
  { label: "Roofing", href: "/services/roofing" },
  { label: "Waterproofing", href: "/services/waterproofing" },
  { label: "Sheet Metal", href: "/services/sheet-metal" },
  { label: "Glazing", href: "/services/glazing" },
  { label: "Repairs & Maintenance", href: "/services/repairs-maintenance" },
  { label: "Request a Quote", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="bg-ink-950 text-white">
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-brand-400 uppercase">
          <span aria-hidden className="h-0.5 w-8 bg-brand-500" />
          Error 404
        </p>
        <h1 className="mt-3 font-display text-5xl leading-[1.05] font-bold tracking-wide uppercase sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink-300">
          The page you are looking for has moved or no longer exists. Head back to the homepage, browse our services, or
          call the office in Encino and we will point you in the right direction.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/" variant="accent" size="lg">
            <Home aria-hidden className="h-5 w-5" />
            Back to homepage
          </Button>
          <Button href={site.phones.office.href} variant="outlineLight" size="lg">
            <PhoneCall aria-hidden className="h-5 w-5" />
            {site.phones.office.label}
          </Button>
        </div>
        <nav aria-label="Helpful links" className="mt-12">
          <p className="text-sm font-semibold tracking-[0.2em] text-ink-400 uppercase">Popular pages</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {popularLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex items-center gap-1.5 font-semibold text-white underline decoration-brand-500 underline-offset-4 hover:text-brand-400">
                  {link.label}
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
