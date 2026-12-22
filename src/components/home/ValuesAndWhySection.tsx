import { FormEvent, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import {
  buildWhatsAppUrl,
  contactContent,
  homeContent,
  serviceCategories,
} from "../../../content";
import { contactFormSchema, ContactFormValues } from "../../lib/validation";
import { AngledButton } from "../AngledButton";
import { SectionLabel } from "../SectionLabel";
import { SlantedReveal } from "../SlantedReveal";
import { WhatsAppIcon } from "../WhatsAppIcon";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

export function ValuesAndWhySection() {
  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "general-inquiry",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const selectedServiceTitle =
    serviceCategories.find((s) => s.slug === values.service)?.title ?? undefined;

  const updateField = <K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setServerError("");
    }
  };

  const handleQuickSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError("");

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !payload?.ok) {
        setStatus("error");
        setServerError(
          payload?.error ||
            "Your inquiry could not be delivered right now. Please try again later or open the full contact page."
        );
        return;
      }

      setStatus("success");
      setValues({
        name: "",
        company: "",
        phone: "",
        email: "",
        service: "general-inquiry",
        message: "",
      });
    } catch {
      setStatus("error");
      setServerError("Network error while sending your inquiry. Please try again.");
    }
  };

  return (
    <section
      id="level-cta"
      className="cv-section relative overflow-hidden bg-core-black py-14 text-core-white sm:py-24 lg:py-28"
    >
      <div className="blueprint-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Side: Get in Touch Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionLabel number="06" label="Get in Touch" dark />
              <SlantedReveal delay={0.05}>
                <h2 className="font-display-expanded mt-4 text-[clamp(1.5rem,3.8vw,3.35rem)] font-black uppercase leading-[1.04] tracking-tight text-core-white sm:leading-[1.02]">
                  {homeContent.closingCta.heading}
                </h2>
              </SlantedReveal>
              <SlantedReveal delay={0.1}>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-core-white/80 sm:mt-5 sm:text-base">
                  {homeContent.closingCta.body}
                </p>
              </SlantedReveal>

              <SlantedReveal delay={0.14} distance={14}>
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <AngledButton to={homeContent.closingCta.buttonHref} variant="outline-light" className="w-full sm:w-auto">
                    Contact Page
                  </AngledButton>
                  <AngledButton
                    href={buildWhatsAppUrl(selectedServiceTitle)}
                    external
                    variant="amber"
                    showArrow={false}
                    icon={<WhatsAppIcon className="h-[18px] w-[18px]" />}
                    className="w-full sm:w-auto"
                  >
                    WhatsApp Inquiry
                  </AngledButton>
                </div>
              </SlantedReveal>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-core-white/15 pt-6 sm:mt-12 sm:grid-cols-2 sm:pt-8">
              {contactContent.channels.map((ch, idx) => {
                const lower = ch.label.toLowerCase();
                const href = lower.includes("telephone")
                  ? `tel:${ch.value.replace(/[^\d+]/g, "")}`
                  : lower.includes("email")
                    ? `mailto:${ch.value}`
                    : lower.includes("whatsapp")
                      ? buildWhatsAppUrl(selectedServiceTitle)
                      : undefined;
                const external = lower.includes("whatsapp");

                return (
                  <SlantedReveal key={ch.label} delay={0.08 + idx * 0.05} distance={12}>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-core-amber">
                      {ch.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-core-white/90 break-words">
                      {href ? (
                        <a
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          className="transition-colors hover:text-core-amber"
                        >
                          {ch.value}
                        </a>
                      ) : (
                        ch.value
                      )}
                    </dd>
                  </SlantedReveal>
                );
              })}
            </dl>
          </div>

          {/* Right Side: Enquiry Form */}
          <SlantedReveal delay={0.1} className="lg:col-span-7">
            <div className="relative bg-core-white p-5 text-core-black clip-angle-panel sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-core-white/25 clip-angle-panel-border"
              />
              <h3 className="font-display-expanded text-xl font-extrabold uppercase tracking-tight text-core-black sm:text-2xl">
                Get in Touch — Project Enquiry
              </h3>
              <p className="mt-2 text-sm text-steel">
                Submit your contact details and target service division directly to our contracting desk.
              </p>

              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="relative mt-6 bg-concrete p-6 clip-angle-tr"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-core-black/20 clip-angle-tr-border"
                  />
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-core-black" aria-hidden="true" />
                    <div>
                      <p className="font-display-expanded text-base font-extrabold uppercase text-core-black">
                        {contactContent.form.successTitle}
                      </p>
                      <p className="mt-1.5 text-sm text-steel">
                        {contactContent.form.successBody}
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="mt-4 text-xs font-bold uppercase tracking-wider text-core-black underline"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} noValidate className="mt-6 space-y-4">

                  {status === "error" && serverError && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-start gap-3 bg-core-black p-4 text-core-white clip-angle-tr"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-core-amber" aria-hidden="true" />
                      <p className="text-xs leading-relaxed text-core-white/90">{serverError}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="home-name" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                        Full Name *
                      </label>
                      <input
                        id="home-name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full border border-core-black/25 bg-core-white px-3.5 py-2.5 text-base sm:text-sm text-core-black focus:border-core-black focus:outline-none"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1 text-xs font-semibold text-core-black">Error: {fieldErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="home-company" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                        Company
                      </label>
                      <input
                        id="home-company"
                        type="text"
                        value={values.company ?? ""}
                        onChange={(e) => updateField("company", e.target.value)}
                        placeholder="Company (optional)"
                        className="mt-1.5 w-full border border-core-black/25 bg-core-white px-3.5 py-2.5 text-base sm:text-sm text-core-black focus:border-core-black focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="home-phone" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                        Phone Number *
                      </label>
                      <input
                        id="home-phone"
                        type="tel"
                        required
                        value={values.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="+000 00 000 0000"
                        className="mt-1.5 w-full border border-core-black/25 bg-core-white px-3.5 py-2.5 text-base sm:text-sm text-core-black focus:border-core-black focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs font-semibold text-core-black">Error: {fieldErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="home-email" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                        Email Address *
                      </label>
                      <input
                        id="home-email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full border border-core-black/25 bg-core-white px-3.5 py-2.5 text-base sm:text-sm text-core-black focus:border-core-black focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs font-semibold text-core-black">Error: {fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="home-service" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                      Service Division *
                    </label>
                    <select
                      id="home-service"
                      value={values.service}
                      onChange={(e) => updateField("service", e.target.value)}
                      className="mt-1.5 w-full border border-core-black/25 bg-core-white px-3.5 py-2.5 text-base sm:text-sm font-medium text-core-black focus:border-core-black focus:outline-none"
                    >
                      <option value="general-inquiry">General Contracting / Multiple Divisions</option>
                      {serviceCategories.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {cat.number}. {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="home-message" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                      Project Scope *
                    </label>
                    <textarea
                      id="home-message"
                      rows={3}
                      required
                      value={values.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="Brief summary of required works, building type, or schedule..."
                      className="mt-1.5 w-full border border-core-black/25 bg-core-white px-3.5 py-2.5 text-base sm:text-sm text-core-black focus:border-core-black focus:outline-none"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-xs font-semibold text-core-black">Error: {fieldErrors.message}</p>
                    )}
                  </div>

                  <AngledButton
                    type="submit"
                    variant="amber"
                    disabled={status === "submitting"}
                    className="w-full sm:w-auto"
                  >
                    {status === "submitting"
                      ? contactContent.form.submittingLabel
                      : contactContent.form.submitLabel}
                  </AngledButton>
                </form>
              )}
            </div>
          </SlantedReveal>
        </div>
      </div>
    </section>
  );
}
