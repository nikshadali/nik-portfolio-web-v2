"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

const INQUIRY_TYPES = [
  "SaaS / Product Build",
  "Agency / Contract Frontend",
  "Full-Time Frontend Role",
  "UI / Performance Audit",
] as const;

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function validateFields(): FieldErrors {
    const errors: FieldErrors = {};
    if (name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 15) {
      errors.message = "Please share a brief overview (at least 15 characters).";
    }
    return errors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errors = validateFields();
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setStatus("error");
      setFeedback("Please fix the highlighted fields before submitting.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization,
          inquiryType,
          message,
          website,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            `Something went wrong. You can email me directly at ${SITE_CONFIG.email}.`
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.delivered === "email"
          ? "Thank you — your inquiry has been sent. I will review your message and respond directly."
          : `Your inquiry was validated, but live email forwarding is not yet configured in this environment. Please email ${SITE_CONFIG.email} directly so nothing is missed.`
      );
      setName("");
      setEmail("");
      setOrganization("");
      setMessage("");
      setFieldErrors({});
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while submitting. Please email ${SITE_CONFIG.email} directly.`
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
      noValidate
    >
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs text-[var(--color-ink)] uppercase"
          >
            Your Name <span className="text-[var(--color-accent)]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
            }}
            placeholder="Alex Morgan"
            className="mt-2 w-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[#6b7280]"
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs text-[var(--color-ink)] uppercase"
          >
            Email Address <span className="text-[var(--color-accent)]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
            }}
            placeholder="alex@company.com"
            className="mt-2 w-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[#6b7280]"
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-org"
            className="block font-mono text-xs text-[var(--color-ink)] uppercase"
          >
            Company / Agency
          </label>
          <input
            id="contact-org"
            name="organization"
            type="text"
            autoComplete="organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Optional"
            className="mt-2 w-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[#6b7280]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-type"
            className="block font-mono text-xs text-[var(--color-ink)] uppercase"
          >
            Inquiry Type
          </label>
          <select
            id="contact-type"
            name="inquiryType"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="mt-2 w-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs text-[var(--color-ink)] uppercase"
        >
          Project Scope or Role Details{" "}
          <span className="text-[var(--color-accent)]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
          }}
          placeholder="Share your goals, tech stack, timeline, or role details..."
          className="mt-2 w-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[#6b7280]"
        />
        {fieldErrors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 border p-3.5 text-sm ${
            status === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {status === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex cursor-pointer items-center gap-2 border border-[var(--color-accent)] bg-[var(--color-accent)] px-6 py-3 text-xs font-semibold tracking-wide text-[#090a0c] uppercase transition-colors hover:bg-[#f0ad70] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send Inquiry"}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
