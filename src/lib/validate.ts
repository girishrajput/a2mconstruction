/** Shared validation for the quote / careers forms (used by the client and the API route). */

export type FormKind = "quote" | "careers";

export type FormValues = {
  kind: FormKind;
  name: string;
  email: string;
  phone: string;
  company: string;
  /** Service slug for quote requests */
  service: string;
  /** Position slug for careers applications */
  position: string;
  message: string;
  /** Honeypot — must stay empty */
  website: string;
  page: string;
};

export type FieldErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, email: 160, phone: 40, company: 160, service: 80, position: 80, message: 5000, page: 200 };

export function validateForm(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = "Please enter your full name.";
  else if (name.length > LIMITS.name) errors.name = "That name is too long.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email) || email.length > LIMITS.email) errors.email = "Please enter a valid email address.";
  const digits = phone.replace(/\D/g, "");
  if (phone && (digits.length < 10 || digits.length > 15)) errors.phone = "Please enter a valid phone number, including the area code.";
  if (!message || message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  else if (message.length > LIMITS.message) errors.message = "Your message is too long. Please shorten it or call us.";

  if (values.kind === "quote") {
    if (!values.service) errors.service = "Please choose the service you need.";
    else if (values.service.length > LIMITS.service) errors.service = "Please choose a listed option.";
  } else {
    if (!values.position) errors.position = "Please choose a position, or choose General application.";
    else if (values.position.length > LIMITS.position) errors.position = "Please choose a listed option.";
  }
  if (values.company.length > LIMITS.company) errors.company = "That company name is too long.";
  return errors;
}

/** Normalise a parsed request body into FormValues, trimming strings and dropping unknown fields. */
export function normalizeForm(body: unknown): FormValues | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Record<string, unknown>;
  const str = (key: string, max: number) => (typeof raw[key] === "string" ? (raw[key] as string).trim().slice(0, max) : "");
  const kind: FormKind = raw.kind === "careers" ? "careers" : "quote";
  return {
    kind,
    name: str("name", LIMITS.name),
    email: str("email", LIMITS.email),
    phone: str("phone", LIMITS.phone),
    company: str("company", LIMITS.company),
    service: str("service", LIMITS.service),
    position: str("position", LIMITS.position),
    message: str("message", LIMITS.message),
    website: str("website", 200),
    page: str("page", LIMITS.page),
  };
}

/** Allowed select values so the API never stores arbitrary strings. */
export function isAllowedOption(value: string, allowed: readonly string[]): boolean {
  return allowed.includes(value);
}
