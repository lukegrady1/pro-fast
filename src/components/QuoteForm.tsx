"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle,
  WarningCircle,
  CircleNotch,
  PaperPlaneTilt,
} from "@phosphor-icons/react";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"name" | "phone" | "email", string>>;

const SERVICE_TYPES = ["Residential", "Commercial", "Emergency"] as const;

const PHONE_RE = /^[\d\s()+.-]{10,}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  function validate(data: FormData): Errors {
    const next: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    if (name.length < 2) next.name = "Please enter your name.";
    if (!PHONE_RE.test(phone)) next.phone = "Enter a valid phone number.";
    if (email && !EMAIL_RE.test(email))
      next.email = "Enter a valid email address.";
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill hidden fields; humans don't.
    if (String(data.get("company") ?? "")) {
      setStatus("success"); // silently accept + drop
      form.reset();
      return;
    }

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    const payload = {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      serviceType: data.get("serviceType"),
      message: data.get("message"),
      source: "profasthvac.com — quote form",
    };

    try {
      const url = process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL;
      if (!url) throw new Error("Webhook URL not configured");

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center rounded-card border border-success/40 bg-success/5 px-8 py-14 text-center"
      >
        <CheckCircle weight="fill" className="size-14 text-success" />
        <h3 className="mt-4 text-2xl font-bold text-navy">Request received</h3>
        <p className="mt-2 max-w-sm text-slate">
          Thanks — we&apos;ll be in touch shortly. Need help now? Call us at{" "}
          <a href="tel:+15089817055" className="font-semibold text-red">
            508-981-7055
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={inputCls(errors.name)}
            placeholder="Jane Smith"
          />
        </Field>
        <Field label="Phone" name="phone" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            className={inputCls(errors.phone)}
            placeholder="508-555-0123"
          />
        </Field>
      </div>

      <Field label="Email" name="email" error={errors.email} optional>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          className={inputCls(errors.email)}
          placeholder="jane@email.com"
        />
      </Field>

      <Field label="Service type" name="serviceType">
        <select
          id="serviceType"
          name="serviceType"
          defaultValue="Residential"
          className={`${inputCls()} appearance-none bg-[length:1.2em] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235B6573' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
          }}
        >
          {SERVICE_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="How can we help?" name="message" optional>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={`${inputCls()} resize-y`}
          placeholder="Tell us about the project, system, or issue…"
        />
      </Field>

      {/* honeypot — visually hidden, not tab-reachable */}
      <div aria-hidden className="absolute -left-[9999px]" tabIndex={-1}>
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-sharp border border-red/30 bg-red/5 px-4 py-3 text-sm text-red-dark"
        >
          <WarningCircle weight="fill" className="size-5 shrink-0" />
          Something went wrong sending your request. Please call{" "}
          <a href="tel:+15089817055" className="font-semibold underline">
            508-981-7055
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-sharp bg-red px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <CircleNotch weight="bold" className="size-5 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <PaperPlaneTilt weight="fill" className="size-5" />
            Request My Quote
          </>
        )}
      </button>
      <p className="text-xs text-slate">
        Prefer to talk? Call{" "}
        <a href="tel:+15089817055" className="font-semibold text-red">
          508-981-7055
        </a>{" "}
        — free estimates, no pressure.
      </p>
    </form>
  );
}

function inputCls(error?: string) {
  return `w-full rounded-sharp border bg-white px-4 py-3 text-base text-ink placeholder:text-slate/60 transition-colors focus:outline-none focus:ring-2 focus:ring-red/40 ${
    error ? "border-red" : "border-steel focus:border-navy"
  }`;
}

function Field({
  label,
  name,
  required,
  optional,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-semibold text-navy"
      >
        {label}
        {required && <span className="ml-0.5 text-red">*</span>}
        {optional && (
          <span className="ml-1 font-normal text-slate">(optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-sm text-red-dark" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
