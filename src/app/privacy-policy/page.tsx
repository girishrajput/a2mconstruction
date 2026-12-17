import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { getLegalPage } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

const page = getLegalPage("privacy-policy")!;

export const metadata: Metadata = pageMetadata({ title: page.seo.title, description: page.seo.description, path: "/privacy-policy" });

export default function PrivacyPolicyPage() {
  return <LegalLayout page={page} />;
}
