"use client";

import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { FormEvent, useState } from "react";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { contact } = portfolioData;

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message?: string;
    deliveredVia?: string;
  }>({ type: "idle" });

  const validate = (data: FormValues): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = "Please enter at least 2 characters for your name.";
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a brief subject (min 3 characters).";
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (min 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        message: "Please review the highlighted fields before sending.",
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        deliveredVia?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setStatus({
          type: "error",
          message:
            payload.error ||
            "Could not send your message right now. Please try email directly.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          payload.message || "Thank you! Your message has been received.",
        deliveredVia: payload.deliveredVia,
      });
      setValues({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please use the direct email link.",
      });
    }
  };

  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    values.subject || "Portfolio Inquiry — Data Analyst Role"
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          description="Looking for an entry-level Data Analyst or Data Processing opportunity? Feel free to reach out directly or send a message below."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-5">
            <div className="glass-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Direct Contact Details
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Open to Data Analyst, Data Processing, and entry-level
                  analytics roles or internships.
                </p>

                <div className="mt-6 space-y-3.5">
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-pink-100 bg-pink-50/50 p-4 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-pink-600 shadow-sm">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Email
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {contact.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-pink-500" />
                  </a>

                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-pink-100 bg-pink-50/50 p-4 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-pink-600 shadow-sm">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Phone
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {contact.phone}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-pink-500" />
                  </a>

                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-pink-100 bg-pink-50/50 p-4 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-pink-600 shadow-sm">
                        <Linkedin className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          LinkedIn
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {contact.linkedinHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-pink-500" />
                  </a>

                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-pink-100 bg-pink-50/50 p-4 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-pink-600 shadow-sm">
                        <Github className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          GitHub
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {contact.githubHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-pink-500" />
                  </a>
                </div>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal className="lg:col-span-7" delay={0.08}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Recruiter or Hiring Manager"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/30 ${
                      errors.name
                        ? "border-rose-400 focus:border-rose-500"
                        : "border-pink-100 focus:border-pink-400"
                    }`}
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/30 ${
                      errors.email
                        ? "border-rose-400 focus:border-rose-500"
                        : "border-pink-100 focus:border-pink-400"
                    }`}
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  placeholder="Entry-Level Data Analyst Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/30 ${
                    errors.subject
                      ? "border-rose-400 focus:border-rose-500"
                      : "border-pink-100 focus:border-pink-400"
                  }`}
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Share role details, interview availability, or project inquiries..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-y rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/30 ${
                    errors.message
                      ? "border-rose-400 focus:border-rose-500"
                      : "border-pink-100 focus:border-pink-400"
                  }`}
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status.type === "success" ? (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{status.message}</span>
                  </div>
                  {status.deliveredVia === "validated-fallback" ? (
                    <a
                      href={mailtoHref}
                      className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-pink-700 underline underline-offset-2 hover:text-pink-800"
                    >
                      Open in default email app
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              ) : null}

              {status.type === "error" ? (
                <div
                  role="alert"
                  className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-pink-500/20 transition hover:-translate-y-0.5 hover:from-pink-700 hover:to-rose-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status.type === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Let&apos;s Connect
                    </>
                  )}
                </button>

                <a
                  href={mailtoHref}
                  className="text-xs font-semibold text-slate-500 transition hover:text-pink-600"
                >
                  Prefer email client? Send directly →
                </a>
              </div>
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
