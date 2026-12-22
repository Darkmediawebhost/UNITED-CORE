import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Building2, Layers } from "lucide-react";
import { SlantedReveal } from "../SlantedReveal";

export function FeaturedServicePanelsAndHighlights() {
  return (
    <section
      aria-label="Core contracting highlights"
      className="relative overflow-hidden border-t-2 border-t-core-amber border-b border-b-core-black/10 bg-core-white text-core-black"
    >
      <div
        className="blueprint-grid-light pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-9">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {/* 01 · Contracting Scope (Info Tile) */}
          <SlantedReveal delay={0} distance={16} className="h-full">
            <div className="relative flex h-full items-center gap-3.5 overflow-hidden bg-concrete/45 px-4 py-4 clip-angle-tr sm:px-5 sm:py-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-core-black/15"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-core-black/14 clip-angle-tr-border"
              />
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center bg-core-black text-core-amber clip-angle-tr sm:h-12 sm:w-12"
              >
                <Layers className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-steel">
                  01 · Contracting Scope
                </span>
                <p className="font-display-expanded mt-1 text-sm font-black uppercase leading-tight tracking-tight text-core-black sm:text-base">
                  8 Integrated Divisions
                </p>
                <p className="mt-1 text-xs text-steel">
                  Civil, finishing, MEP &amp; supply
                </p>
              </div>
            </div>
          </SlantedReveal>

          {/* 02 · Sectors Served (Info Tile) */}
          <SlantedReveal delay={0.06} distance={16} className="h-full">
            <div className="relative flex h-full items-center gap-3.5 overflow-hidden bg-concrete/45 px-4 py-4 clip-angle-tr sm:px-5 sm:py-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-core-black/15"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-core-black/14 clip-angle-tr-border"
              />
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center bg-core-black text-core-amber clip-angle-tr sm:h-12 sm:w-12"
              >
                <Building2 className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-steel">
                  02 · Sectors Served
                </span>
                <p className="font-display-expanded mt-1 text-sm font-black uppercase leading-tight tracking-tight text-core-black sm:text-base">
                  Multi-Sector Delivery
                </p>
                <p className="mt-1 text-xs text-steel">
                  Residential · Commercial · Industrial
                </p>
              </div>
            </div>
          </SlantedReveal>

          {/* 03 · Primary CTA — Request a Quote (High-Contrast Amber Tile) */}
          <SlantedReveal delay={0.12} distance={16} className="h-full">
            <Link
              to="/contact"
              className="group relative flex h-full items-center justify-between gap-3 overflow-hidden bg-core-amber px-4 py-4 text-core-black shadow-sm clip-angle-tr transition-[transform,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.96] sm:px-5 sm:py-5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-core-black transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-tr-border transition-colors duration-250 group-hover:bg-core-black"
              />
              <div className="relative z-10 min-w-0 transition-colors duration-250 group-hover:text-core-white">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-core-black/75 transition-colors duration-250 group-hover:text-core-amber">
                  03 · Direct Inquiry
                </span>
                <span className="font-display-expanded mt-1 block text-sm font-black uppercase leading-tight tracking-tight sm:text-base">
                  Request a Quote
                </span>
                <span className="mt-1 block text-xs font-medium text-core-black/80 transition-colors duration-250 group-hover:text-core-white/80">
                  Start your project brief
                </span>
              </div>
              <span
                aria-hidden="true"
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center bg-core-black text-core-amber clip-angle-tr transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-core-amber group-hover:text-core-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </SlantedReveal>

          {/* 04 · Secondary CTA — Explore All Services (High-Contrast Dark Tile) */}
          <SlantedReveal delay={0.18} distance={16} className="h-full">
            <Link
              to="/services"
              className="group relative flex h-full items-center justify-between gap-3 overflow-hidden bg-core-black px-4 py-4 text-core-white shadow-sm clip-angle-tr transition-[transform,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.96] sm:px-5 sm:py-5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-core-amber transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-core-black clip-angle-tr-border transition-colors duration-250 group-hover:bg-core-amber"
              />
              <div className="relative z-10 min-w-0 transition-colors duration-250 group-hover:text-core-black">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-core-amber transition-colors duration-250 group-hover:text-core-black/75">
                  04 · Capabilities
                </span>
                <span className="font-display-expanded mt-1 block text-sm font-black uppercase leading-tight tracking-tight sm:text-base">
                  Explore All Services
                </span>
                <span className="mt-1 block text-xs text-core-white/75 transition-colors duration-250 group-hover:text-core-black/80">
                  Browse technical scopes
                </span>
              </div>
              <span
                aria-hidden="true"
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center bg-core-amber text-core-black clip-angle-tr transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-core-black group-hover:text-core-amber group-hover:translate-x-0.5"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </SlantedReveal>
        </div>
      </div>
    </section>
  );
}
