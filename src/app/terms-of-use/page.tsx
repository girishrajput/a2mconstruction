import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { getLegalPage } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

const page = getLegalPage("terms-of-use")!;

export const metadata: Metadata = pageMetadata({ title: page.seo.title, description: page.seo.description, path: "/terms-of-use" });

export default function TermsOfUsePage() {
  return <LegalLayout page={page} />;
}
