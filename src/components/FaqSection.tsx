import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

type Faq = { question: string; answer: string };

type FaqSectionProps = {
  faqs: Faq[];
  title?: string;
  description?: string;
  id?: string;
};

/** Accessible <details>-based FAQ list plus FAQPage structured data. */
export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  description = "Answers to the questions commercial building owners, facility managers and public works teams ask us most often.",
  id = "faq",
}: FaqSectionProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section aria-labelledby={`${id}-title`} className="bg-ink-50 py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id={`${id}-title`} eyebrow="FAQ" title={title} description={description} />
          </div>
          <div className="divide-y divide-ink-200 border-y border-ink-200 lg:col-span-8">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group py-5" open={index === 0 || undefined}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-ink-950 marker:hidden [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-brand-700 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 pr-8 leading-relaxed text-ink-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={jsonLd} />
      </Container>
    </section>
  );
}
