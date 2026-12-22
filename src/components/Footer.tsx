import { ComponentType } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppUrl, contactContent, serviceCategories, siteConfig } from "../../content";
import { scrollToPosition } from "../lib/lenis";
import { AngledButton } from "./AngledButton";
import { SlantedReveal } from "./SlantedReveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

function resolveChannelMeta(
  label: string,
  value: string
): { href?: string; external?: boolean; icon: ComponentType<{ className?: string }> } {
  const lower = label.toLowerCase();
  if (lower.includes("telephone") || lower.includes("phone")) {
    return { href: siteConfig.topBar.phoneHref, icon: Phone };
  }
  if (lower.includes("email")) {
    return { href: `mailto:${value}`, icon: Mail };
  }
  if (lower.includes("whatsapp")) {
    return { href: buildWhatsAppUrl(), external: true, icon: WhatsAppIcon };
  }
  return { icon: MapPin };
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="cv-section relative overflow-hidden border-t-2 border-t-core-amber bg-core-black text-core-white">
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 blueprint-grid-dark"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 pt-12 pb-32 sm:px-8 sm:pt-16 sm:pb-28 lg:px-12 lg:pt-20 lg:pb-12">
        {/* Top Conversion Band */}
        <SlantedReveal distance={16}>
          <div className="flex flex-col gap-6 border-b border-core-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-core-amber">
                <span className="h-[2px] w-7 bg-core-amber" aria-hidden="true" />
                <span>Project Inquiries</span>
              </div>
              <h2 className="mt-3 font-display-expanded text-2xl font-extrabold uppercase tracking-tight text-core-white sm:text-3xl lg:text-4xl">
                Discuss Your Contracting Scope
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-core-white/70 sm:text-base">
                Civil works, architectural finishing, custom joinery, technical installations, utilities, materials supply, and manpower solutions.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3 lg:shrink-0">
              <AngledButton
                to={siteConfig.primaryCta.href}
                variant="amber"
                className="w-full !px-6 !py-3 text-xs sm:w-auto sm:text-sm"
              >
                {siteConfig.primaryCta.label}
              </AngledButton>
              <AngledButton
                href={buildWhatsAppUrl()}
                external
                variant="outline-light"
                showArrow={false}
                icon={<WhatsAppIcon className="h-[18px] w-[18px]" />}
                className="w-full !px-6 !py-3 text-xs sm:w-auto sm:text-sm"
              >
                WhatsApp
              </AngledButton>
            </div>
          </div>
        </SlantedReveal>

        {/* Main 4-Column Architectural Directory */}
        <SlantedReveal delay={0.08} distance={16} className="grid grid-cols-1 gap-9 py-10 sm:grid-cols-2 sm:gap-10 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:py-14">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="inline-block" aria-label="UNITED CORE Home">
              <img
                src={siteConfig.logos.onDark}
                alt={siteConfig.logos.alt}
                loading="lazy"
                decoding="async"
                className="h-7 w-auto object-contain sm:h-8"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-core-white/75">
              {siteConfig.footer.summary}
            </p>

            <p className="mt-4 text-sm font-bold tracking-wide text-core-amber">
              {siteConfig.tagline}
            </p>

            <div className="mt-6 border-t border-core-white/10 pt-5 text-xs leading-relaxed text-core-white/60">
              <p className="font-semibold text-core-white/85">{siteConfig.fullLegalName}</p>
              <p className="mt-1">{siteConfig.topBar.officeHours}</p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="border-b border-core-white/10 pb-3 text-xs font-bold uppercase tracking-[0.18em] text-core-white/60">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:block sm:space-y-2.5">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="group inline-flex min-h-[40px] items-center gap-2.5 py-0.5 text-sm font-medium text-core-white/85 transition-colors hover:text-core-amber sm:min-h-0"
                  >
                    <span className="font-display-expanded text-[11px] font-bold text-core-amber/80 tabular-nums transition-colors group-hover:text-core-amber">
                      {item.number}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Divisions Column */}
          <div className="lg:col-span-3">
            <h3 className="border-b border-core-white/10 pb-3 text-xs font-bold uppercase tracking-[0.18em] text-core-white/60">
              Contracting Divisions
            </h3>
            <ul className="mt-4 space-y-2">
              {serviceCategories.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex min-h-[36px] items-center justify-between gap-2 py-0.5 text-sm text-core-white/80 transition-colors hover:text-core-amber sm:min-h-0"
                  >
                    <span className="inline-flex items-baseline gap-2.5 min-w-0">
                      <span className="font-display-expanded text-[11px] font-bold text-core-amber tabular-nums shrink-0">
                        {service.number}
                      </span>
                      <span className="truncate">{service.title}</span>
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 opacity-0 -translate-x-1 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Desk Column */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="border-b border-core-white/10 pb-3 text-xs font-bold uppercase tracking-[0.18em] text-core-white/60">
              Contact Desk
            </h3>
            <dl className="mt-4 space-y-3.5 text-sm">
              {contactContent.channels.map((ch) => {
                const meta = resolveChannelMeta(ch.label, ch.value);
                const Icon = meta.icon;

                return (
                  <div key={ch.label} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-core-white/5 text-core-amber clip-angle-tr"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-core-white/55">
                        {ch.label}
                      </dt>
                      <dd className="mt-0.5 font-medium text-core-white/90">
                        {meta.href ? (
                          <a
                            href={meta.href}
                            target={meta.external ? "_blank" : undefined}
                            rel={meta.external ? "noopener noreferrer" : undefined}
                            className="break-words transition-colors hover:text-core-amber"
                          >
                            {ch.value}
                          </a>
                        ) : (
                          <span className="break-words">{ch.value}</span>
                        )}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </SlantedReveal>

        {/* Bottom Copyright & Quick Return Bar */}
        <div className="flex flex-col gap-4 border-t border-core-white/10 pt-7 text-xs text-core-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.footer.copyrightOwner}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <span>{siteConfig.subtitle}</span>
            <button
              type="button"
              onClick={() => scrollToPosition(0, false)}
              className="group inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-core-white/85 transition-colors hover:text-core-amber"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
