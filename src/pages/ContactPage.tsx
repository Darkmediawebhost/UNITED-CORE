import { ComponentType, FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { buildWhatsAppUrl, contactContent, serviceCategories, siteConfig } from "../../content";
import { contactFormSchema, ContactFormValues } from "../lib/validation";
import { PageHead } from "../components/PageHead";
import { AngledButton } from "../components/AngledButton";
import { BlueprintLine } from "../components/BlueprintLine";
import { SectionLabel } from "../components/SectionLabel";
import { SlantedReveal } from "../components/SlantedReveal";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

function resolveChannelMeta(
  label: string,
  value: string,
  serviceTitle?: string
): { href?: string; external?: boolean; icon: ComponentType<{ className?: string }> } {
  const lower = label.toLowerCase();
  if (lower.includes("telephone") || lower.includes("phone")) {
    return { href: siteConfig.topBar.phoneHref, icon: Phone };
  }
  if (lower.includes("email")) {
    return { href: `mailto:${value}`, icon: Mail };
  }
  if (lower.includes("whatsapp")) {
    return { href: buildWhatsAppUrl(serviceTitle), external: true, icon: WhatsAppIcon };
  }
  return { icon: MapPin };
}

export function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const [searchParams] = useSearchParams();

  const requestedService = searchParams.get("service") ?? "";
  const matchedService = serviceCategories.some((s) => s.slug === requestedService)
    ? requestedService
    : "general-inquiry";

  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: matchedService,
    message: "",
  });

  useEffect(() => {
    if (serviceCategories.some((s) => s.slug === requestedService)) {
      setValues((prev) => ({ ...prev, service: requestedService }));
    }
  }, [requestedService]);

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

  const handleSubmit = async (e: FormEvent) => {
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
      setStatus("idle");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setServerError(
          payload?.error ||
            "Your inquiry could not be delivered right now. Please try again later or reach us via the listed contact channels."
        );
        return;
      }

      setStatus("success");
      setValues({
        name: "",
        company: "",
        phone: "",
        email: "",
        service: matchedService,
        message: "",
      });
    } catch {
      setStatus("error");
      setServerError(
        "Network error while sending your inquiry. Please verify your connection and try again."
      );
    }
  };

  return (
    <>
      <PageHead title={contactContent.seo.title} description={contactContent.seo.description} />

      <section className="bg-concrete pt-24 pb-12 text-core-black sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel number="05" label={contactContent.eyebrow} />
            <h1 className="font-display-expanded mt-4 text-[clamp(1.5rem,4.2vw,3.9rem)] font-black uppercase leading-[1.04] tracking-[-0.02em] text-core-black sm:leading-[1.02]">
              {contactContent.heading}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-steel sm:mt-5 sm:text-lg">
              {contactContent.lead}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-core-white py-14 text-core-black sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <BlueprintLine />

          <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Direct Channels + Prefilled WhatsApp link per service */}
            <SlantedReveal direction="right" className="space-y-6 lg:col-span-4">
              <div className="relative bg-concrete/55 p-5 clip-angle-panel sm:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-panel-border"
                />
                <h2 className="font-display-expanded text-lg font-extrabold uppercase tracking-tight text-core-black">
                  Direct Channels
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-steel">
                  {contactContent.officeDetailsNote}
                </p>

                <dl className="mt-7 space-y-5">
                  {contactContent.channels.map((ch) => {
                    const meta = resolveChannelMeta(ch.label, ch.value, selectedServiceTitle);
                    const Icon = meta.icon;

                    return (
                      <div key={ch.label} className="flex items-start gap-3 border-t border-core-black/10 pt-4">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-core-black text-core-amber clip-angle-tr"
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <dt className="text-xs font-bold uppercase tracking-wider text-steel">
                            {ch.label}
                          </dt>
                          <dd className="mt-1 text-sm font-semibold text-core-black break-words sm:text-base">
                            {meta.href ? (
                              <a
                                href={meta.href}
                                target={meta.external ? "_blank" : undefined}
                                rel={meta.external ? "noopener noreferrer" : undefined}
                                className="transition-colors hover:text-steel hover:underline"
                              >
                                {ch.value}
                              </a>
                            ) : (
                              ch.value
                            )}
                          </dd>
                        </div>
                      </div>
                    );
                  })}
                </dl>

                <div className="mt-8 border-t border-core-black/10 pt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-steel">
                    Direct WhatsApp Message
                  </p>
                  <p className="mt-1 text-xs text-steel">
                    Opens WhatsApp prefilled for{" "}
                    <span className="font-bold text-core-black">
                      {selectedServiceTitle ?? "General Contracting"}
                    </span>
                    .
                  </p>
                  <AngledButton
                    href={buildWhatsAppUrl(selectedServiceTitle)}
                    external
                    variant="amber"
                    showArrow={false}
                    icon={<WhatsAppIcon className="h-[18px] w-[18px]" />}
                    className="mt-4 w-full max-w-full !pl-4 !pr-6 text-xs"
                  >
                    WhatsApp: {selectedServiceTitle ?? "General Inquiry"}
                  </AngledButton>
                </div>
              </div>

              <div className="relative bg-core-white p-5 clip-angle-tr sm:p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-tr-border"
                />
                <h3 className="font-display-expanded text-sm font-extrabold uppercase tracking-wider text-core-black">
                  WhatsApp by Service Division
                </h3>
                <ul className="mt-4 space-y-1">
                  {serviceCategories.map((cat) => (
                    <li key={cat.slug}>
                      <a
                        href={buildWhatsAppUrl(cat.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-2 border-b border-core-black/10 px-1.5 py-2.5 text-xs font-semibold text-core-black transition-colors duration-200 hover:bg-concrete/70"
                      >
                        <span className="inline-flex min-w-0 flex-1 items-baseline gap-2 leading-snug">
                          <span className="font-display-expanded shrink-0 text-[11px] font-extrabold text-steel tabular-nums group-hover:text-core-black">
                            {cat.number}
                          </span>
                          <span className="min-w-0 break-words">{cat.title}</span>
                        </span>
                        <WhatsAppIcon
                          className="h-4 w-4 shrink-0 text-steel transition-transform duration-200 group-hover:scale-110 group-hover:text-core-black"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </SlantedReveal>

            {/* Right Column: Validated Inquiry Form */}
            <SlantedReveal direction="left" delay={0.08} className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="contact-success"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    role="status"
                    aria-live="polite"
                    className="relative bg-concrete p-5 clip-angle-panel sm:p-10"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 bg-core-black/20 clip-angle-panel-border"
                    />
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-core-black" aria-hidden="true" />
                      <div>
                        <h2 className="font-display-expanded text-xl font-extrabold uppercase tracking-tight text-core-black sm:text-2xl">
                          {contactContent.form.successTitle}
                        </h2>
                        <p className="mt-3 max-w-xl text-base leading-relaxed text-steel">
                          {contactContent.form.successBody}
                        </p>
                        <div className="mt-8">
                          <AngledButton
                            variant="dark"
                            onClick={() => setStatus("idle")}
                            showArrow={false}
                            className="w-full sm:w-auto"
                          >
                            Send Another Inquiry
                          </AngledButton>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >

                    {status === "error" && serverError && (
                      <div
                        role="alert"
                        aria-live="assertive"
                        className="flex items-start gap-3 border border-core-black bg-core-black p-4 text-core-white clip-angle-tr"
                      >
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-core-amber" aria-hidden="true" />
                        <div className="text-sm leading-relaxed">
                          <p className="font-bold text-core-amber">Delivery Failed</p>
                          <p className="mt-0.5 text-core-white/90">{serverError}</p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                          Full Name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? "error-name" : undefined}
                          placeholder="Your full name"
                          className="mt-2 w-full border border-core-black/25 bg-core-white px-4 py-3 text-base sm:text-sm text-core-black placeholder:text-steel/60 transition-colors duration-200 focus:border-core-black focus:outline-none"
                        />
                        {fieldErrors.name && (
                          <p id="error-name" className="mt-1.5 text-xs font-semibold text-core-black">
                            Error: {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-company" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                          Company / Organization
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          value={values.company ?? ""}
                          onChange={(e) => updateField("company", e.target.value)}
                          aria-invalid={Boolean(fieldErrors.company)}
                          aria-describedby={fieldErrors.company ? "error-company" : undefined}
                          placeholder="Company name (optional)"
                          className="mt-2 w-full border border-core-black/25 bg-core-white px-4 py-3 text-base sm:text-sm text-core-black placeholder:text-steel/60 transition-colors duration-200 focus:border-core-black focus:outline-none"
                        />
                        {fieldErrors.company && (
                          <p id="error-company" className="mt-1.5 text-xs font-semibold text-core-black">
                            Error: {fieldErrors.company}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                          Phone Number <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={values.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          aria-invalid={Boolean(fieldErrors.phone)}
                          aria-describedby={fieldErrors.phone ? "error-phone" : undefined}
                          placeholder="+000 00 000 0000"
                          className="mt-2 w-full border border-core-black/25 bg-core-white px-4 py-3 text-base sm:text-sm text-core-black placeholder:text-steel/60 transition-colors duration-200 focus:border-core-black focus:outline-none"
                        />
                        {fieldErrors.phone && (
                          <p id="error-phone" className="mt-1.5 text-xs font-semibold text-core-black">
                            Error: {fieldErrors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                          Email Address <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={fieldErrors.email ? "error-email" : undefined}
                          placeholder="name@company.com"
                          className="mt-2 w-full border border-core-black/25 bg-core-white px-4 py-3 text-base sm:text-sm text-core-black placeholder:text-steel/60 transition-colors duration-200 focus:border-core-black focus:outline-none"
                        />
                        {fieldErrors.email && (
                          <p id="error-email" className="mt-1.5 text-xs font-semibold text-core-black">
                            Error: {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                        Service Division <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => updateField("service", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.service)}
                        aria-describedby={fieldErrors.service ? "error-service" : undefined}
                        className="mt-2 w-full border border-core-black/25 bg-core-white px-4 py-3 text-base sm:text-sm font-medium text-core-black transition-colors duration-200 focus:border-core-black focus:outline-none"
                      >
                        <option value="general-inquiry">General Contracting / Multiple Divisions</option>
                        {serviceCategories.map((cat) => (
                          <option key={cat.slug} value={cat.slug}>
                            {cat.number}. {cat.title}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.service && (
                        <p id="error-service" className="mt-1.5 text-xs font-semibold text-core-black">
                          Error: {fieldErrors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-core-black">
                        Project Scope &amp; Details <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={values.message}
                        onChange={(e) => updateField("message", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={fieldErrors.message ? "error-message" : undefined}
                        placeholder="Outline your site location, building type, required disciplines, or target schedule..."
                        className="mt-2 w-full border border-core-black/25 bg-core-white px-4 py-3 text-base sm:text-sm text-core-black placeholder:text-steel/60 transition-colors duration-200 focus:border-core-black focus:outline-none"
                      />
                      {fieldErrors.message && (
                        <p id="error-message" className="mt-1.5 text-xs font-semibold text-core-black">
                          Error: {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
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
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </SlantedReveal>
          </div>
        </div>
      </section>
    </>
  );
}
