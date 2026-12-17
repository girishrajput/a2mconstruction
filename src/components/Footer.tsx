import Link from "next/link";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { services } from "@/data/services";
import { site, formatAddress } from "@/data/site";

const quickLinks = [
  { label: "Our Clients", href: "/clients" },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
];

const columnTitle = "text-sm font-semibold tracking-[0.2em] text-white uppercase";
const footerLink = "text-ink-300 transition-colors hover:text-white";

/** Multi-column site footer: services, quick links, contact details, social links and credits. */
export function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-300">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo tone="dark" />
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-400">{site.positioning}</p>
          <address className="mt-6 space-y-3 text-sm not-italic">
            <p className="flex items-start gap-3">
              <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
              <span>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Phone aria-hidden className="h-5 w-5 shrink-0 text-brand-500" />
              <a href={site.phones.office.href} className="font-semibold text-white hover:text-brand-400">
                {site.phones.office.label}
              </a>
              <span className="text-ink-400">Office</span>
            </p>
            <p className="flex items-center gap-3 pl-8">
              <a href={site.phones.mobile.href} className="font-semibold text-white hover:text-brand-400">
                {site.phones.mobile.label}
              </a>
              <span className="text-ink-400">Mobile</span>
            </p>
          </address>
        </div>

        <nav aria-label="Footer services" className="lg:col-span-3">
          <h2 className={columnTitle}>Services</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className={footerLink}>
                  {service.shortName ?? service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer quick links" className="lg:col-span-2">
          <h2 className={columnTitle}>Quick Links</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={footerLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className={columnTitle}>Connect</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {site.social.map((link) =>
              link.href ? (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-3 text-ink-300 transition-colors hover:text-white"
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <SocialIcon icon={link.icon} className="h-4 w-4 shrink-0 text-brand-500" />
                    {link.label}
                    {link.href.startsWith("http") && <ExternalLink aria-hidden className="h-3.5 w-3.5 opacity-60" />}
                  </a>
                </li>
              ) : (
                <li key={link.label} className="inline-flex items-center gap-3 text-ink-400">
                  <SocialIcon icon={link.icon} className="h-4 w-4 shrink-0" />
                  {link.label}
                  <span className="text-xs tracking-wide uppercase">(coming soon)</span>
                </li>
              ),
            )}
          </ul>
          <p className="mt-6 text-sm">
            <a
              href={site.mapLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-white underline decoration-brand-500 underline-offset-4 hover:text-brand-400"
            >
              Open in Google Maps
              <ExternalLink aria-hidden className="h-4 w-4" />
            </a>
            <span className="mt-1 block text-ink-500">{formatAddress()}</span>
          </p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="py-6 text-sm text-ink-400">
          <p>
            © 2026 {site.name} All rights reserved. Design by{" "}
            <a href={site.designCredit.href} target="_blank" rel="noopener noreferrer" className="text-ink-300 hover:text-white">
              {site.designCredit.label}
            </a>
            . Photos by {site.photoCredit}.
          </p>
        </Container>
      </div>
    </footer>
  );
}
