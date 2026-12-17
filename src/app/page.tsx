import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import {
  CustomDesignShop,
  EmergencyBanner,
  FeaturedProjects,
  Hero,
  SectorsSection,
  ServicesSection,
  SustainableCallout,
  WhyA2M,
} from "@/components/home/HomeSections";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Building Envelope Contractor in Encino, California | A2M",
  description:
    "Encino, CA building envelope contractor for roofing, waterproofing, sheet metal and glazing, with Union crews serving Los Angeles commercial and public works.",
  path: "/",
  imageAlt: "A2M Construction Inc. — building envelope contractor in Encino, California",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyA2M />
      <ServicesSection />
      <EmergencyBanner />
      <SustainableCallout />
      <CustomDesignShop />
      <SectorsSection />
      <FeaturedProjects />
      <CtaBand />
    </>
  );
}
