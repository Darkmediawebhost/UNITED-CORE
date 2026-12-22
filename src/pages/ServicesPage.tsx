import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Search, X } from "lucide-react";
import {
  buildWhatsAppUrl,
  serviceCategories,
  servicesPageContent,
  ServiceCategory,
} from "../../content";
import { PageHead } from "../components/PageHead";
import { AngledButton } from "../components/AngledButton";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { BlueprintLine } from "../components/BlueprintLine";
import { DivisionIcon } from "../components/DivisionIcon";
import { SlantedReveal } from "../components/SlantedReveal";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { scrollToElementById } from "../lib/lenis";

export function ServicesPage() {
  const shouldReduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState(serviceCategories[0].slug);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) {
      return serviceCategories.map((cat) => ({
        category: cat,
        matchedItems: cat.items,
      }));
    }

    return serviceCategories
      .map((cat) => {
        const titleMatch =
          cat.title.toLowerCase().includes(normalizedQuery) ||
          cat.tagline.toLowerCase().includes(normalizedQuery) ||
          cat.description.toLowerCase().includes(normalizedQuery);

        const itemMatches = cat.items.filter((item) =>
          item.toLowerCase().includes(normalizedQuery)
        );

        if (titleMatch && itemMatches.length === 0) {
          return { category: cat, matchedItems: cat.items };
        }
        return { category: cat, matchedItems: itemMatches };
      })
      .filter((entry) => entry.matchedItems.length > 0);
  }, [normalizedQuery]);

  useEffect(() => {
    if (filteredCategories.length === 0) return;

    const handleScroll = () => {
      const targetOffset = 180;
      let current = filteredCategories[0].category.slug;

      for (const entry of filteredCategories) {
        const el = document.getElementById(`service-${entry.category.slug}`);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= targetOffset) {
          current = entry.category.slug;
        }
      }
      setActiveSlug(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [filteredCategories]);

  const jumpToCategory = (slug: string) => {
    setActiveSlug(slug);
    scrollToElementById(`service-${slug}`, 96);
  };

  const totalItemsCount = useMemo(
    () => serviceCategories.reduce((acc, cat) => acc + cat.items.length, 0),
    []
  );

  return (
    <>
      <PageHead
        title={servicesPageContent.seo.title}
        description={servicesPageContent.seo.description}
      />

      {/* Dark Architectural Hero */}
      <section className="relative overflow-hidden bg-core-black pt-24 pb-12 text-core-white sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="blueprint-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 hidden h-16 w-44 bg-core-amber lg:block"
          style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0 100%)" }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-core-amber">
                <span className="h-[2px] w-7 bg-core-amber" aria-hidden="true" />
                <span>{servicesPageContent.hero.eyebrow}</span>
              </div>
              <h1 className="font-display-expanded mt-4 text-[clamp(1.5rem,4.5vw,4rem)] font-black uppercase leading-[1.04] tracking-[-0.02em] text-core-white sm:leading-[1.02]">
                {servicesPageContent.hero.heading}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-core-white/80 sm:mt-5 sm:text-lg">
                {servicesPageContent.hero.lead}
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <div className="relative grid grid-cols-2 bg-core-white/[0.04] clip-angle-tr">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-core-white/20 clip-angle-tr-border"
                />
                <div className="border-r border-core-white/15 p-4 sm:p-5">
                  <span className="font-display-expanded block text-2xl font-black text-core-amber tabular-nums sm:text-4xl">
                    0{serviceCategories.length}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-core-white/75">
                    Service Divisions
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <span className="font-display-expanded block text-2xl font-black text-core-white tabular-nums sm:text-4xl">
                    {totalItemsCount}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-core-white/75">
                    Technical Scopes
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Search input across all 8 divisions & items */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 max-w-2xl"
          >
            <label htmlFor="service-search" className="sr-only">
              Search individual service items across all 8 categories
            </label>
            <div className="relative flex items-center border border-core-white/25 bg-core-white/5 transition-colors duration-200 focus-within:border-core-amber focus-within:bg-core-white/10">
              <Search className="ml-4 h-4 w-4 shrink-0 text-core-amber" aria-hidden="true" />
              <input
                id="service-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search scopes (e.g., HVAC, fire-rated door, waterproofing, joinery, RCC)..."
                className="w-full bg-transparent px-3.5 py-3 text-base sm:text-sm text-core-white placeholder:text-core-white/50 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="mr-2 inline-flex h-8 w-8 items-center justify-center text-core-white/70 transition-colors hover:text-core-amber"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            {normalizedQuery && (
              <p className="mt-2.5 text-xs text-core-white/70 tabular-nums">
                Showing {filteredCategories.length} of {serviceCategories.length} service divisions matching "{query.trim()}"
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Mobile Swipeable Category Chips */}
      {filteredCategories.length > 0 && (
        <div className="sticky top-16 z-20 border-b border-core-black/10 bg-core-white/95 backdrop-blur-md lg:hidden">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 py-2.5">
            {filteredCategories.map(({ category }) => {
              const isActive = activeSlug === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => jumpToCategory(category.slug)}
                  className={`relative inline-flex min-h-[38px] shrink-0 items-center gap-1.5 px-3 py-2 text-xs font-bold whitespace-nowrap clip-angle-tr transition-colors ${
                    isActive
                      ? "text-core-black"
                      : "bg-concrete text-core-black hover:bg-core-black hover:text-core-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-service-chip-active"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      aria-hidden="true"
                      className="absolute inset-0 bg-core-amber"
                    />
                  )}
                  <span className="relative z-10 tabular-nums">{category.number}</span>
                  <span className="relative z-10">{category.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content Area: Sticky Index + 8 Alternating Full Sections */}
      <div className="bg-core-white">
        <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-12">
          {/* Desktop Sticky Category Index */}
          <aside className="hidden border-r border-core-black/10 bg-concrete/45 lg:col-span-3 lg:block">
            <div className="sticky top-20 p-6 xl:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-steel">
                Service Index (01–08)
              </p>
              <nav aria-label="Service categories index" className="mt-5">
                <ul className="space-y-1.5">
                  {serviceCategories.map((cat) => {
                    const isVisible = filteredCategories.some((f) => f.category.slug === cat.slug);
                    const isActive = activeSlug === cat.slug && isVisible;
                    return (
                      <li key={cat.slug}>
                        <button
                          type="button"
                          disabled={!isVisible}
                          onClick={() => jumpToCategory(cat.slug)}
                          className={`group relative flex w-full items-start gap-3 px-3.5 py-2.5 text-left transition-colors clip-angle-tr ${
                            isActive
                              ? "text-core-black"
                              : isVisible
                                ? "text-core-black hover:bg-concrete"
                                : "cursor-not-allowed text-steel/45"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="desktop-service-index-active"
                              transition={
                                shouldReduceMotion
                                  ? { duration: 0 }
                                  : { type: "spring", stiffness: 400, damping: 34 }
                              }
                              aria-hidden="true"
                              className="absolute inset-0 bg-core-amber"
                            />
                          )}
                          <span className="font-display-expanded relative z-10 mt-0.5 text-xs font-extrabold tabular-nums">
                            {cat.number}
                          </span>
                          <span className="relative z-10 text-xs font-semibold leading-snug">
                            {cat.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-8 border-t border-core-black/10 pt-6">
                <p className="text-xs leading-relaxed text-steel">
                  Need a multidisciplinary contracting package or project quotation?
                </p>
                <div className="mt-4">
                  <AngledButton to="/contact" variant="amber" className="w-full !py-2.5 !text-xs">
                    Request a Quote
                  </AngledButton>
                </div>
              </div>
            </div>
          </aside>

          {/* Service Sections Column */}
          <div className="lg:col-span-9">
            {filteredCategories.length === 0 ? (
              <SlantedReveal className="px-4 py-16 text-center sm:px-12 sm:py-24">
                <p className="font-display-expanded text-xl font-extrabold uppercase text-core-black">
                  No matching service items found
                </p>
                <p className="mx-auto mt-3 max-w-md text-sm text-steel">
                  No scopes matched "{query.trim()}". Clear the search filter to browse all eight contracting divisions.
                </p>
                <div className="mt-6">
                  <AngledButton onClick={() => setQuery("")} variant="amber" showArrow={false}>
                    Show All 8 Divisions
                  </AngledButton>
                </div>
              </SlantedReveal>
            ) : (
              filteredCategories.map(({ category, matchedItems }, index) => (
                <ServiceCategoryBlock
                  key={category.slug}
                  category={category}
                  matchedItems={matchedItems}
                  isFiltered={Boolean(normalizedQuery)}
                  index={index}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}

interface ServiceCategoryBlockProps {
  category: ServiceCategory;
  matchedItems: string[];
  isFiltered: boolean;
  index: number;
}

function ServiceCategoryBlock({
  category,
  matchedItems,
  isFiltered,
  index,
}: ServiceCategoryBlockProps) {
  const isDark = category.layoutStyle === "dark-blueprint";
  const isFullImage = category.layoutStyle === "image-full";

  const surfaceClass = isDark
    ? "bg-core-black text-core-white blueprint-grid-dark"
    : index % 2 === 1
      ? "bg-concrete text-core-black"
      : "bg-core-white text-core-black";

  return (
    <section
      id={`service-${category.slug}`}
      className={`border-b border-core-black/15 px-4 py-12 sm:px-8 sm:py-20 lg:px-12 lg:py-24 ${surfaceClass}`}
    >
      <SlantedReveal>
        {/* Header block */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3.5">
            <span
              className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center clip-angle-tr ${
                isDark
                  ? "bg-core-white/5 text-core-amber"
                  : "bg-core-white text-core-black"
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 clip-angle-tr-border ${
                  isDark ? "bg-core-white/20" : "bg-core-black/20"
                }`}
              />
              <DivisionIcon slug={category.slug} className="relative z-10 h-5 w-5" />
            </span>
            <span
              className={`font-display-expanded text-2xl font-black tabular-nums sm:text-3xl ${
                isDark ? "text-core-amber" : "text-core-black"
              }`}
            >
              {category.number}
            </span>
            <span
              className={`text-xs font-bold uppercase tracking-widest ${
                isDark ? "text-core-white/70" : "text-steel"
              }`}
            >
              {category.tagline}
            </span>
          </div>

          <span
            className={`text-xs font-bold uppercase tracking-wider tabular-nums ${
              isDark ? "text-core-white/70" : "text-steel"
            }`}
          >
            {matchedItems.length} {isFiltered ? "Matched" : "Listed"} Scopes
          </span>
        </div>

        <h2
          className={`font-display-expanded mt-3 text-[clamp(1.65rem,3vw,2.65rem)] font-extrabold uppercase leading-[1.04] tracking-tight ${
            isDark ? "text-core-white" : "text-core-black"
          }`}
        >
          {category.title}
        </h2>

        <BlueprintLine dark={isDark} className="mt-6" />

        {/* Alternating Compositions: image-full vs image-left vs dark-blueprint */}
        {isFullImage ? (
          <div className="mt-8 space-y-8">
            <ArchitecturalImage
              src={category.image}
              alt={category.imageAlt}
              aspectClass="aspect-[21/9]"
              clipClass="clip-angle-panel"
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className={`text-base leading-relaxed ${isDark ? "text-core-white/80" : "text-steel"}`}>
                  {category.description}
                </p>
                <CategoryActions category={category} isDark={isDark} />
              </div>
              <div className="lg:col-span-7">
                <ServiceItemsList items={matchedItems} isDark={isDark} />
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className={isDark ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}>
              <ArchitecturalImage
                src={category.image}
                alt={category.imageAlt}
                aspectClass="aspect-[4/3]"
                clipClass="clip-angle-panel"
              />
              <p className={`mt-6 text-sm leading-relaxed sm:text-base ${isDark ? "text-core-white/80" : "text-steel"}`}>
                {category.description}
              </p>
              <CategoryActions category={category} isDark={isDark} />
            </div>

            <div className={isDark ? "lg:order-1 lg:col-span-7" : "lg:col-span-7"}>
              <ServiceItemsList items={matchedItems} isDark={isDark} />
            </div>
          </div>
        )}
      </SlantedReveal>
    </section>
  );
}

function ServiceItemsList({ items, isDark }: { items: string[]; isDark: boolean }) {
  return (
    <ul
      className={`divide-y ${
        isDark
          ? "divide-core-white/15 border-y border-core-white/15"
          : "divide-core-black/12 border-y border-core-black/12"
      }`}
    >
      {items.map((item, idx) => (
        <li
          key={item}
          className={`flex items-baseline gap-3.5 px-2 py-3.5 transition-colors duration-200 sm:-mx-2 sm:gap-4 ${
            isDark ? "hover:bg-core-white/[0.04]" : "hover:bg-core-black/[0.03]"
          }`}
        >
          <span
            className={`font-display-expanded w-7 shrink-0 text-xs font-bold tabular-nums ${
              isDark ? "text-core-amber" : "text-steel"
            }`}
          >
            {String(idx + 1).padStart(2, "0")}
          </span>
          <span className={`text-sm font-semibold sm:text-base ${isDark ? "text-core-white" : "text-core-black"}`}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function CategoryActions({ category, isDark }: { category: ServiceCategory; isDark: boolean }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
      <AngledButton
        to={`/contact?service=${category.slug}`}
        variant="amber"
        className="col-span-2 w-full !pl-4 !pr-6 !py-2.5 text-xs sm:w-auto sm:!pl-6 sm:!pr-8 sm:!py-3 sm:text-sm"
      >
        Request this service
      </AngledButton>
      <AngledButton
        to={`/services/${category.slug}`}
        variant={isDark ? "outline-light" : "dark"}
        showArrow
        className="w-full !pl-3.5 !pr-5 !py-2.5 text-xs sm:w-auto sm:!pl-6 sm:!pr-8 sm:!py-3 sm:text-sm"
      >
        Division Details
      </AngledButton>
      <AngledButton
        href={buildWhatsAppUrl(category.title)}
        external
        variant={isDark ? "outline-light" : "outline-dark"}
        showArrow={false}
        ariaLabel={`WhatsApp regarding ${category.title}`}
        icon={<WhatsAppIcon className="h-[18px] w-[18px]" />}
        className="w-full !pl-3.5 !pr-5 !py-2.5 text-xs sm:w-auto sm:!pr-6"
      >
        WhatsApp
      </AngledButton>
    </div>
  );
}
