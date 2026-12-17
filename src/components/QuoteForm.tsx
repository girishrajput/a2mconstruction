"use client";

import { Suspense, useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronDown, CircleCheck, CircleX, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { positions } from "@/data/careers";
import { site } from "@/data/site";
import { validateForm, type FieldErrors, type FormKind } from "@/lib/validate";
import { cn } from "@/lib/utils";

type QuoteFormProps = {
  /** "quote" asks for a service; "careers" asks for a position */
  kind?: FormKind;
  defaultService?: string;
  defaultPosition?: string;
  className?: string;
};

const SERVICE_OPTIONS = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "other", label: "Other / Not sure yet" },
];

const POSITION_OPTIONS = [
  ...positions.map((p) => ({ value: p.slug, label: `${p.title} — ${p.type}` })),
  { value: "general", label: "General application" },
];

const initialValues = { name: "", email: "", phone: "", company: "", service: "", position: "", message: "", website: "" };

type Status = "idle" | "submitting" | "success" | "error";

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink-900">
        {label}
        {required && (
          <span aria-hidden className="text-brand-700">
            {" "}
            *
          </span>
        )}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
          <CircleX aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-ink-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "block w-full rounded-md border bg-white px-4 py-3 text-base text-ink-950 shadow-sm transition focus:outline-none focus:ring-2",
    hasError
      ? "border-red-700 focus:border-red-700 focus:ring-red-700/30"
      : "border-ink-300 focus:border-brand-500 focus:ring-brand-500/30",
  );
}

/**
 * Quote / contact / application form with client validation, a honeypot and accessible errors.
 *
 * Links such as "Request an estimate" on a service page pass ?service=<slug>
 * (or ?position=<slug> from the careers page) so the select is preselected.
 * useSearchParams needs a Suspense boundary so static pages keep a static shell.
 */
export function QuoteForm(props: QuoteFormProps) {
  return (
    <Suspense fallback={<QuoteFormInner {...props} />}>
      <QuoteFormFromQuery {...props} />
    </Suspense>
  );
}

function QuoteFormFromQuery({ kind = "quote", ...props }: QuoteFormProps) {
  const searchParams = useSearchParams();
  const requested = searchParams.get(kind === "careers" ? "position" : "service") ?? "";
  const options = kind === "careers" ? POSITION_OPTIONS : SERVICE_OPTIONS;
  const fromQuery = options.some((option) => option.value === requested) ? requested : "";

  return kind === "careers" ? (
    <QuoteFormInner {...props} kind="careers" defaultPosition={fromQuery || props.defaultPosition} />
  ) : (
    <QuoteFormInner {...props} kind="quote" defaultService={fromQuery || props.defaultService} />
  );
}

function QuoteFormInner({ kind = "quote", defaultService = "", defaultPosition = "", className }: QuoteFormProps) {
  const formId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const pathname = usePathname();
  const [values, setValues] = useState({ ...initialValues, service: defaultService, position: defaultPosition });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
  // Remember the defaults the current values were built from, so a new ?service=
  // value or a newly picked position updates its select without clearing other fields.
  const [seenDefaults, setSeenDefaults] = useState({ service: defaultService, position: defaultPosition });
  if (seenDefaults.service !== defaultService || seenDefaults.position !== defaultPosition) {
    setSeenDefaults({ service: defaultService, position: defaultPosition });
    setValues((v) => ({ ...v, service: defaultService, position: defaultPosition }));
  }

  const isCareers = kind === "careers";
  const options = isCareers ? POSITION_OPTIONS : SERVICE_OPTIONS;
  const selectKey = isCareers ? "position" : "service";
  const id = (field: string) => `${formId}-${field}`;

  // After a successful submit the tall form is replaced by a short confirmation, which would land
  // above the visitor's scroll position: bring it into view and move focus to it.
  useEffect(() => {
    if (status !== "success") return;
    const panel = document.getElementById(`${formId}-status`);
    if (!panel) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }, [status, formId]);

  function update(field: keyof typeof initialValues, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = { ...values, kind, page: pathname };
    const nextErrors = validateForm(payload);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(id(firstError))?.focus();
      return;
    }
    setSubmittedName(values.name.trim());
    setStatus("submitting");
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setValues({ ...initialValues, service: defaultService, position: defaultPosition });
    setErrors({});
    setStatus("idle");
  }

  const describedBy = (field: keyof FieldErrors, hint?: string) =>
    errors[field] ? id(`${field}-error`) : hint ? id(`${field}-hint`) : undefined;

  const messageHint = isCareers
    ? "Trades, years of experience, certifications and when you can start."
    : "Building type, location and the work you need — a roof leak, an estimate, a new envelope system.";

  if (status === "success") {
    return (
      <div
        id={id("status")}
        role="status"
        aria-live="polite"
        tabIndex={-1}
        className={cn("flex flex-col items-start gap-4 rounded-lg border border-ink-200 bg-white p-8", className)}
      >
        <CircleCheck className="h-12 w-12 text-brand-600" aria-hidden />
        <h3 className="font-display text-3xl font-bold tracking-wide text-ink-950 uppercase">
          {isCareers ? "Application received" : "Request received"}
        </h3>
        <p className="leading-relaxed text-ink-600">
          Thank you, {submittedName.split(" ")[0]}. We have received your{" "}
          {isCareers ? "application" : "request for an estimate"} and will contact you shortly.
        </p>
        <p className="leading-relaxed text-ink-600">
          For an active roof leak or anything urgent, call the office at{" "}
          <a href={site.phones.office.href} className="font-semibold text-ink-950 underline underline-offset-4">
            {site.phones.office.label}
          </a>
          .
        </p>
        <Button type="button" variant="outline" onClick={reset}>
          Send another {isCareers ? "application" : "request"}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={id("title")}
      className={cn("rounded-lg border border-ink-200 bg-white p-6 shadow-sm sm:p-8", className)}
    >
      <h3 id={id("title")} className="font-display text-3xl font-bold tracking-wide text-ink-950 uppercase">
        {isCareers ? "Application form" : "Request a free estimate"}
      </h3>
      <p className="mt-2 text-ink-500">
        {isCareers
          ? "Tell us about your trade and experience. Fields marked * are required."
          : "Tell us about your project and we will get back to you within one business day. Fields marked * are required."}
      </p>

      {status === "error" && (
        <div role="alert" className="mt-6 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-red-800">
          <CircleX aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
          <p>
            Something went wrong while sending your message. Please try again, or call the office at{" "}
            <a href={site.phones.office.href} className="font-semibold underline underline-offset-4">
              {site.phones.office.label}
            </a>
            .
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} label="Full name" required error={errors.name}>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={inputClass(Boolean(errors.name))}
          />
        </Field>
        <Field id={id("email")} label="Email" required error={errors.email}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={inputClass(Boolean(errors.email))}
          />
        </Field>
        <Field id={id("phone")} label="Phone" error={errors.phone} hint="Optional, but the fastest way to reach you.">
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone", "Optional, but the fastest way to reach you.")}
            className={inputClass(Boolean(errors.phone))}
          />
        </Field>
        <Field id={id("company")} label="Company / Organization" error={errors.company}>
          <input
            id={id("company")}
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={describedBy("company")}
            className={inputClass(Boolean(errors.company))}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id={id(selectKey)} label={isCareers ? "Position" : "Service needed"} required error={errors[selectKey]}>
            <div className="relative">
              <select
                id={id(selectKey)}
                name={selectKey}
                required
                value={values[selectKey]}
                onChange={(e) => update(selectKey, e.target.value)}
                aria-invalid={Boolean(errors[selectKey])}
                aria-describedby={describedBy(selectKey)}
                className={cn(inputClass(Boolean(errors[selectKey])), "appearance-none pr-11")}
              >
                <option value="">{isCareers ? "Select a position" : "Select a service"}</option>
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-ink-500"
              />
            </div>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field
            id={id("message")}
            label={isCareers ? "Tell us about your experience" : "Project details"}
            required
            error={errors.message}
            hint={messageHint}
          >
            <textarea
              id={id("message")}
              name="message"
              rows={5}
              required
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={describedBy("message", messageHint)}
              className={cn(inputClass(Boolean(errors.message)), "min-h-32 resize-y")}
            />
          </Field>
        </div>
      </div>

      {/* Honeypot: hidden from people, tempting for bots. Must stay empty. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input
          id={id("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="accent" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? (
            <>
              <LoaderCircle aria-hidden className="h-5 w-5 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send aria-hidden className="h-5 w-5" />
              {isCareers ? "Submit application" : "Request estimate"}
            </>
          )}
        </Button>
        <p className="text-sm text-ink-500">
          We only use your details to respond to this message. See our{" "}
          <a href="/privacy-policy" className="font-semibold text-ink-900 underline underline-offset-4">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
