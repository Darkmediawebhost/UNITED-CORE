import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { buildWhatsAppUrl, getAdjacentServices, getServiceBySlug, homeContent } from "../../content";
import { PageHead } from "../components/PageHead";
import { AngledButton } from "../components/AngledButton";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { BlueprintLine } from "../components/BlueprintLine";
import { DivisionIcon } from "../components/DivisionIcon";
import { SlantedReveal } from "../components/SlantedReveal";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceDetailPage() {
  const shouldReduceMotion = useReducedMotion();
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return <NotFoundPage />;
  }

  const { prev, next, related } = getAdjacentServices(service.slug);

  const scopeFaqs = [
    {
      question: `What project types are supported under ${service.title}?`,
      answer: `UNITED CORE delivers ${service.title.toLowerCase()} across residential, commercial, industrial, and infrastructure projects—either as a standalone scope or integrated with our civil, finishing, MEP, and supply divisions.`,
    },
    {
      question: "How does UNITED CORE coordinate this work with other trades on site?",
      answer:
        "Every project follows our five-stage workflow—Consult, Plan, Supply, Build, and Hand Over & Maintain—aligning civil, architectural, and MEP schedules so materials, installation teams, and inspections stay synchronized.",
    },
    {
      question: "Can materials and skilled manpower be included in the contracting package?",
      answer:
        "Yes. Depending on your project requirements, we can provide full turnkey execution including specification-compliant materials supply, certified installation teams, site engineers, and construction equipment.",
    },
    {
      question: `How do I request a quotation for ${service.title}?`,
      answer:
        "Use the 'Request this service' button on this page to open the inquiry form with this division pre-selected, and share your site scope, drawings, or target schedule.",
    },
  ];

  return (
    <>
      <PageHead
        title={`${service.title} — UNITED CORE Services`}
        description={`${service.tagline} ${service.description}`}
      />

      {/* Hero Section */}
      <section className="bg-concrete pt-24 pb-12 text-core-black sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Link
            to="/services"
            className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-wider text-steel transition-colors hover:text-core-black"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center bg-core-black text-core-amber clip-angle-tr">
                  <DivisionIcon slug={service.slug} className="h-5 w-5" />
                </span>
                <span className="bg-core-amber px-6 py-1.5 font-display-expanded text-xs font-black text-core-black tabular-nums clip-angle-slash">
                  DIVISION {service.number}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-steel">
                  {service.items.length} Specialized Scopes
                </span>
              </div>

              <h1 className="font-display-expanded mt-4 text-[clamp(1.5rem,4vw,3.55rem)] font-black uppercase leading-[1.04] tracking-[-0.02em] text-core-black sm:leading-[1.03]">
                {service.title}
              </h1>

              <p className="mt-4 text-lg font-semibold text-core-black sm:text-xl">
                {service.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-steel">
                {service.description}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <AngledButton
                  to={`/contact?service=${service.slug}`}
                  variant="amber"
                  className="col-span-2 w-full !pl-4 !pr-6 !py-2.5 text-xs sm:w-auto sm:!pl-6 sm:!pr-8 sm:!py-3 sm:text-sm"
                >
                  Request this service
                </AngledButton>
                <AngledButton
                  href={buildWhatsAppUrl(service.title)}
                  external
                  variant="dark"
                  showArrow={false}
                  icon={<WhatsAppIcon className="h-[18px] w-[18px]" />}
                  className="w-full !pl-3.5 !pr-5 !py-2.5 text-xs sm:w-auto sm:!pl-6 sm:!pr-8 sm:!py-3 sm:text-sm"
                >
                  WhatsApp
                </AngledButton>
                <AngledButton
                  to="/services"
                  variant="outline-dark"
                  className="w-full !pl-3.5 !pr-5 !py-2.5 text-xs sm:w-auto sm:!pl-6 sm:!pr-8 sm:!py-3 sm:text-sm"
                >
                  All 8 Divisions
                </AngledButton>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <ArchitecturalImage
                src={service.image}
                alt={service.imageAlt}
                aspectClass="aspect-[4/3]"
                priority
                clipClass="clip-angle-panel"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Scope Items */}
      <section className="bg-core-white py-14 text-core-black sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <SlantedReveal className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-widest text-steel">
                Scope Specification
              </p>
              <h2 className="font-display-expanded mt-3 text-2xl font-extrabold uppercase tracking-tight text-core-black sm:text-3xl">
                Included Works &amp; Deliverables
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-steel">
                Every scope within {service.title} is delivered under unified supervision, material quality checks, and site safety compliance.
              </p>
            </SlantedReveal>

            <SlantedReveal delay={0.08} className="lg:col-span-8">
              <BlueprintLine />
              <ol className="grid grid-cols-1 divide-y divide-core-black/15 border-b border-core-black/15 sm:grid-cols-2 sm:gap-x-8">
                {service.items.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3.5 px-2 py-4 transition-colors duration-200 hover:bg-concrete/45 sm:-mx-2 sm:gap-4 sm:py-5"
                  >
                    <span className="font-display-expanded text-sm font-extrabold text-steel tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base font-semibold text-core-black">{item}</span>
                  </li>
                ))}
              </ol>
            </SlantedReveal>
          </div>
        </div>
      </section>

      {/* Execution Standards & Scope FAQs */}
      <section className="border-t border-core-black/10 bg-concrete/45 py-14 text-core-black sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <SlantedReveal className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-widest text-steel">
                Delivery &amp; Coordination
              </p>
              <h2 className="font-display-expanded mt-3 text-2xl font-extrabold uppercase tracking-tight text-core-black">
                Frequently Asked Questions
              </h2>
            </SlantedReveal>

            <SlantedReveal delay={0.08} className="divide-y divide-core-black/15 border-y border-core-black/15 lg:col-span-8">
              {scopeFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors"
                    >
                      <span className="font-display-expanded text-sm font-extrabold uppercase tracking-tight text-core-black transition-colors group-hover:text-steel sm:text-base">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center transition-colors duration-200 clip-angle-tr ${
                          isOpen
                            ? "bg-core-amber text-core-black"
                            : "bg-core-white text-core-black group-hover:bg-core-amber"
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="scope-faq-body"
                          initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-0 text-sm leading-relaxed text-steel sm:pr-8 sm:text-base">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </SlantedReveal>
          </div>
        </div>
      </section>

      {/* Previous / Next Division */}
      <section className="border-y border-core-black/15 bg-concrete text-core-black">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-core-black/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {prev && (
            <Link
              to={`/services/${prev.slug}`}
              className="group flex flex-col justify-between px-4 py-7 transition-colors duration-250 hover:bg-core-amber sm:px-10 sm:py-10"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-steel group-hover:text-core-black">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
                <span>Previous Division ({prev.number})</span>
              </span>
              <span className="font-display-expanded mt-3 text-lg font-extrabold uppercase tracking-tight text-core-black sm:text-xl">
                {prev.title}
              </span>
            </Link>
          )}
          {next && (
            <Link
              to={`/services/${next.slug}`}
              className="group flex flex-col items-start justify-between px-4 py-7 text-left transition-colors duration-250 hover:bg-core-amber sm:items-end sm:px-10 sm:py-10 sm:text-right"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-steel group-hover:text-core-black">
                <span>Next Division ({next.number})</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="font-display-expanded mt-3 text-lg font-extrabold uppercase tracking-tight text-core-black sm:text-xl">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* Related Divisions */}
      <section className="bg-core-white py-14 text-core-black sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <SlantedReveal>
            <h2 className="font-display-expanded text-2xl font-extrabold uppercase tracking-tight text-core-black">
              Related Contracting Divisions
            </h2>
          </SlantedReveal>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {related.map((rel, idx) => (
              <SlantedReveal key={rel.slug} delay={idx * 0.06}>
                <Link
                  to={`/services/${rel.slug}`}
                  className="group relative flex h-full flex-col justify-between bg-concrete/45 p-5 transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-core-amber hover:shadow-lg clip-angle-tr sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-tr-border transition-colors duration-250 group-hover:bg-core-black"
                  />
                  <div>
                    <span className="font-display-expanded text-sm font-extrabold text-core-black tabular-nums">
                      {rel.number}
                    </span>
                    <h3 className="font-display-expanded mt-3 text-lg font-extrabold uppercase tracking-tight text-core-black">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-steel transition-colors group-hover:text-core-black">
                      {rel.tagline}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-core-black">
                    <span>View Division</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5" aria-hidden="true" />
                  </span>
                </Link>
              </SlantedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-core-black py-12 text-core-white sm:py-20">
        <SlantedReveal className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 sm:gap-8 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <h2 className="font-display-expanded text-2xl font-black uppercase tracking-tight text-core-white sm:text-4xl">
              {homeContent.closingCta.heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-core-white/75 sm:text-base">
              Discuss your requirements for {service.title} with our contracting team.
            </p>
          </div>
          <AngledButton to={`/contact?service=${service.slug}`} variant="amber" className="w-full sm:w-auto">
            Request this service
          </AngledButton>
        </SlantedReveal>
      </section>
    </>
  );
}
