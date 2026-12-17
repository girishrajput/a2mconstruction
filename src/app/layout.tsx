import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { services } from "@/data/services";
import { site } from "@/data/site";

const description =
  "Encino, CA building envelope contractor for roofing, waterproofing, sheet metal and glazing, with Union crews serving Los Angeles commercial and public works.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Building Envelope Contractor in Encino, California | A2M",
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.designCredit.label,
  category: "construction",
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: false, address: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Building Envelope Contractor in Encino, California | A2M",
    description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Building Envelope Contractor in Encino, CA | A2M",
    description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

/** Organization / LocalBusiness structured data shared by every page. */
function organizationSchema() {
  const businessId = `${site.url}/#business`;
  const externalProfiles = site.social.map((s) => s.href).filter((href) => href.startsWith("http"));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["GeneralContractor", "LocalBusiness"],
        "@id": businessId,
        name: site.name,
        legalName: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        image: `${site.url}${site.ogImage}`,
        description: site.positioning,
        slogan: site.tagline,
        telephone: site.phones.office.e164,
        contactPoint: [
          {
            "@type": "ContactPoint",
            name: "Office",
            telephone: site.phones.office.e164,
            contactType: "customer service",
            areaServed: "US",
            availableLanguage: "English",
          },
          {
            "@type": "ContactPoint",
            name: "Mobile",
            telephone: site.phones.mobile.e164,
            contactType: "customer service",
            areaServed: "US",
            availableLanguage: "English",
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        areaServed: site.serviceAreas.map((name) => ({ "@type": "Place", name })),
        knowsAbout: ["Building envelope", ...services.map((s) => s.name)],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Building Envelope Services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
          })),
        },
        ...(site.email ? { email: site.email } : {}),
        ...(externalProfiles.length ? { sameAs: externalProfiles } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: `${site.name} Website`,
        inLanguage: "en-US",
        publisher: { "@id": businessId },
      },
    ],
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <JsonLd id="organization-jsonld" data={organizationSchema()} />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
