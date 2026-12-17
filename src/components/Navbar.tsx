"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "Our Clients", href: "/clients" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "News", href: "/news" },
];

const linkClass =
  "inline-flex items-center gap-1 rounded-md px-3 py-2 text-[15px] font-semibold text-ink-700 transition-colors hover:bg-ink-50 hover:text-ink-950";
const activeClass = "text-brand-700 underline decoration-brand-500 decoration-2 underline-offset-8";

/** Sticky header: logo, Services dropdown, section links, quote CTA and a mobile menu with click-to-call. */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close every menu when the route changes. The previous pathname is remembered in
  // state and the menus are reset during render, as React recommends for derived state.
  const [renderedPathname, setRenderedPathname] = useState(pathname);
  if (renderedPathname !== pathname) {
    setRenderedPathname(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  // Escape closes the menus; a click outside closes the dropdown.
  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
        servicesButtonRef.current?.focus();
      }
    };
    const onMouseDown = (event: MouseEvent) => {
      if (servicesOpen && dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [servicesOpen, mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const servicesActive = pathname.startsWith("/services");

  // Hover opens the dropdown; the flag lets the click that follows a hover keep it open
  // instead of toggling it straight back shut. Keyboard and touch users toggle normally.
  const hoverOpened = useRef(false);
  const openDropdown = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    hoverOpened.current = !servicesOpen;
    setServicesOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    hoverOpened.current = false;
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 160);
  };
  const toggleDropdown = () => {
    if (hoverOpened.current) {
      hoverOpened.current = false;
      return;
    }
    setServicesOpen((open) => !open);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow duration-200",
        scrolled ? "border-ink-200 shadow-md" : "border-ink-100",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-ink-950 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Container className="flex h-18 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleClose}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setServicesOpen(false);
              }}
            >
              <button
                ref={servicesButtonRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={toggleDropdown}
                className={cn(linkClass, servicesActive && activeClass)}
              >
                Services
                <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")} />
              </button>
              {servicesOpen && (
                <div
                  id="services-menu"
                  className="absolute top-full left-0 z-50 mt-3 w-[min(680px,calc(100vw-2rem))] overflow-hidden rounded-lg border border-ink-200 bg-white shadow-2xl"
                >
                  <div className="grid gap-1 p-3 sm:grid-cols-2">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="flex items-center gap-3 rounded-md px-3 py-2.5 text-ink-800 transition-colors hover:bg-ink-50 hover:text-ink-950"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded bg-ink-900 text-brand-400">
                          <Icon name={service.icon} className="h-4.5 w-4.5" />
                        </span>
                        <span className="text-sm font-semibold">{service.shortName ?? service.name}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="border-t border-ink-200 bg-ink-50 p-3">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 rounded-sm px-3 py-2 text-sm font-semibold text-brand-700 hover:underline"
                    >
                      View all services
                      <ArrowRight aria-hidden className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              )}
            </li>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={cn(linkClass, isActive(link.href) && activeClass)} aria-current={isActive(link.href) ? "page" : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phones.office.href}
            aria-label={`Call the office at ${site.phones.office.label}`}
            className="grid h-11 w-11 place-items-center rounded-md border border-ink-200 text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700 lg:hidden"
          >
            <Phone aria-hidden className="h-5 w-5" />
          </a>
          {/* The wrapper (not a className on Button) hides the CTA on phones: Button's own
              `inline-flex` would otherwise win over `hidden` in the Tailwind cascade. */}
          <span className="hidden sm:inline-flex">
            <Button href="/contact" variant="accent">
              Request a Quote
            </Button>
          </span>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-md border border-ink-200 text-ink-900 transition-colors hover:border-brand-500 lg:hidden"
          >
            {mobileOpen ? <X aria-hidden className="h-6 w-6" /> : <Menu aria-hidden className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile navigation panel */}
      <div
        id="mobile-menu"
        className={cn("absolute inset-x-0 top-full border-b border-ink-200 bg-white shadow-xl lg:hidden", mobileOpen ? "block" : "hidden")}
      >
        <Container className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto py-4">
          <button
            type="button"
            aria-expanded={mobileServicesOpen}
            aria-controls="mobile-services"
            onClick={() => setMobileServicesOpen((open) => !open)}
            className={cn("flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-lg font-semibold", servicesActive ? "text-brand-700" : "text-ink-900")}
          >
            Services
            <ChevronDown aria-hidden className={cn("h-5 w-5 transition-transform", mobileServicesOpen && "rotate-180")} />
          </button>
          <ul id="mobile-services" className={cn("border-l-2 border-brand-500 pl-3", mobileServicesOpen ? "block" : "hidden")}>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="flex items-center gap-3 rounded-md px-3 py-2.5 text-ink-700 hover:bg-ink-50 hover:text-ink-950">
                  <Icon name={service.icon} className="h-5 w-5 text-brand-700" />
                  {service.shortName ?? service.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="flex items-center gap-3 rounded-md px-3 py-2.5 font-semibold text-brand-700 hover:bg-ink-50">
                View all services
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </li>
          </ul>
          <ul className="mt-2 border-t border-ink-100 pt-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn("block rounded-md px-3 py-3 text-lg font-semibold hover:bg-ink-50", isActive(link.href) ? "text-brand-700" : "text-ink-900")}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-3 border-t border-ink-100 pt-4">
            <Button href="/contact" variant="accent" size="lg" className="w-full">
              Request a Quote
            </Button>
            <Button href={site.phones.office.href} variant="outline" size="lg" className="w-full">
              <Phone aria-hidden className="h-5 w-5" />
              Call {site.phones.office.label}
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
