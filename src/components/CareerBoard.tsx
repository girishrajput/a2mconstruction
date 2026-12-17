"use client";

import { useState } from "react";
import { CircleCheck, Send } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { Button } from "@/components/ui/Button";
import { careerBenefits, positions, type Position } from "@/data/careers";
import { cn } from "@/lib/utils";

/** Sample positions pass through from the server page; the list is serializable data. */
export function CareerBoard() {
  const [selected, setSelected] = useState<string>("general");
  const selectedPosition = positions.find((p) => p.slug === selected);

  function apply(positionSlug: string) {
    setSelected(positionSlug);
    const form = document.getElementById("application-form");
    if (form) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }

  return (
    <div>
      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {positions.map((position) => (
          <PositionCard key={position.slug} position={position} selected={selected === position.slug} onApply={apply} />
        ))}
        {/* Sixth tile keeps the grid even and gives visitors without a matching opening a way in. */}
        <li className="flex h-full flex-col justify-between rounded-lg border border-dashed border-ink-300 bg-ink-50 p-6 sm:p-8">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-brand-700 uppercase">Open application</p>
            <h3 className="mt-4 font-display text-2xl leading-tight font-bold tracking-wide text-ink-950 uppercase">Don&rsquo;t see your trade?</h3>
            <p className="mt-3 leading-relaxed text-ink-600">
              Tell us about your trade and experience with a general application, and our team will get back to you.
            </p>
          </div>
          <div className="mt-6">
            <Button
              type="button"
              variant={selected === "general" ? "primary" : "outline"}
              aria-pressed={selected === "general"}
              onClick={() => apply("general")}
              className="w-full sm:w-auto"
            >
              <Send aria-hidden className="h-4 w-4" />
              {selected === "general" ? "Selected — see form below" : "Send a general application"}
            </Button>
          </div>
        </li>
      </ul>

      <div id="application-form" className="mt-16 scroll-mt-24 border-t border-ink-200 pt-12">
        <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-wide text-ink-950 uppercase sm:text-4xl">
          Apply now
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-500">
          {selectedPosition
            ? `You are applying for ${selectedPosition.title}. Tell us about your trade and experience, and our team will be in touch.`
            : "Tell us how you would like to contribute. Fields marked * are required."}
        </p>
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <QuoteForm kind="careers" defaultPosition={selected} />
          </div>
          <section aria-labelledby="benefits-title" className="lg:col-span-5">
            <h3
              id="benefits-title"
              className="font-display text-2xl leading-[1.1] font-bold tracking-wide text-ink-950 uppercase sm:text-3xl"
            >
              Why work at A2M
            </h3>
            <ul className="mt-6 space-y-5">
              {careerBenefits.map((benefit) => (
                <li key={benefit.title} className="rounded-lg border border-ink-200 bg-white p-6">
                  <CircleCheck aria-hidden className="h-6 w-6 text-brand-600" />
                  <h4 className="mt-3 font-display text-xl font-bold tracking-wide text-ink-950 uppercase">{benefit.title}</h4>
                  <p className="mt-2 leading-relaxed text-ink-600">{benefit.description}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

function PositionCard({
  position,
  selected,
  onApply,
}: {
  position: Position;
  selected: boolean;
  onApply: (slug: string) => void;
}) {
  return (
    <li
      className={cn(
        "flex h-full flex-col rounded-lg border bg-white p-6 shadow-sm sm:p-8",
        selected ? "border-brand-500 ring-2 ring-brand-500/30" : "border-ink-200",
      )}
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-sm bg-ink-100 px-2.5 py-1 font-semibold text-ink-800">{position.department}</span>
        <span className="rounded-sm bg-ink-100 px-2.5 py-1 font-semibold text-ink-800">{position.type}</span>
        {position.isPlaceholder && (
          <span className="rounded-sm bg-brand-500 px-2.5 py-1 font-bold tracking-wide text-ink-950 uppercase">Sample</span>
        )}
      </div>
      <h3 className="mt-4 font-display text-2xl leading-tight font-bold tracking-wide text-ink-950 uppercase">{position.title}</h3>
      <p className="mt-1 text-sm text-ink-500">{position.location}</p>
      <p className="mt-3 leading-relaxed text-ink-700">{position.summary}</p>
      <h4 className="mt-5 text-sm font-semibold tracking-[0.15em] text-ink-500 uppercase">What we are looking for</h4>
      <ul className="mt-2 space-y-1.5">
        {position.requirements.map((requirement) => (
          <li key={requirement} className="flex items-start gap-2 text-sm leading-relaxed text-ink-700">
            <CircleCheck aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            {requirement}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <Button
          type="button"
          variant={selected ? "primary" : "outline"}
          aria-pressed={selected}
          onClick={() => onApply(position.slug)}
          className="w-full sm:w-auto"
        >
          <Send aria-hidden className="h-4 w-4" />
          {selected ? "Selected — see form below" : "Apply for this position"}
        </Button>
      </div>
    </li>
  );
}
