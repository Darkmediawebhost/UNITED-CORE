import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, FolderKanban, Menu, Phone, X } from "lucide-react";
import { buildWhatsAppUrl, NavLinkItem, siteConfig } from "../../content";
import { AngledButton } from "./AngledButton";
import { DivisionIcon } from "./DivisionIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

const DARK_HERO_ROUTES = new Set(["/", "/about", "/services"]);

const ROUTE_PREFETCHERS: Record<string, () => Promise<unknown>> = {
  "/about": () => import("../pages/AboutPage"),
  "/services": () => import("../pages/ServicesPage"),
  "/projects": () => import("../pages/ProjectsPage"),
  "/contact": () => import("../pages/ContactPage"),
};

const prefetchedRoutes = new Set<string>();

function prefetchRoute(href: string) {
  if (prefetchedRoutes.has(href)) return;
  const loader = ROUTE_PREFETCHERS[href];
  if (!loader) return;
  prefetchedRoutes.add(href);
  void loader();
}

function parseServiceSlug(href: string): string | null {
  const parts = href.split("/").filter(Boolean);
  if (parts[0] === "services" && parts[1]) {
    return parts[1];
  }
  return null;
}

function splitNumberedLabel(label: string): { num: string | null; title: string } {
  const match = label.match(/^(\d{2})\.\s+(.+)$/);
  if (match) {
    return { num: match[1], title: match[2] };
  }
  return { num: null, title: label };
}

export function Header() {
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMegaMenu, setOpenMegaMenu] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const hasDarkHero = DARK_HERO_ROUTES.has(pathname);
  const useLightHeader = scrolled || !hasDarkHero || Boolean(openMegaMenu);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMegaMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!openMegaMenu) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMegaMenu(null);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMegaMenu(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMegaMenu]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleEnterMenu = (label: string) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMegaMenu(label);
  };

  const handleLeaveMenu = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMegaMenu(null);
    }, 150);
  };

  const activeMegaNav: NavLinkItem | undefined = siteConfig.navigation.find(
    (item) => item.label === openMegaMenu && item.megaMenu
  );

  return (
    <>
      {/* Subtle backdrop dim when desktop mega-menu is active */}
      <AnimatePresence>
        {activeMegaNav?.megaMenu && (
          <motion.div
            key="mega-backdrop"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpenMegaMenu(null)}
            aria-hidden="true"
            className="fixed inset-0 z-30 hidden bg-core-black/30 backdrop-blur-[1px] lg:block"
          />
        )}
      </AnimatePresence>

      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          useLightHeader
            ? "border-b border-core-black/10 bg-core-white/95 text-core-black shadow-sm backdrop-blur-md"
            : "border-b border-core-white/12 bg-core-black/55 text-core-white backdrop-blur-md"
        }`}
      >
        {/* Main Sticky Single-Row Architectural Navigation Bar */}
        <div className="relative" onMouseLeave={handleLeaveMenu}>
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8 lg:h-[74px] lg:px-12">
            {/* Brand Logo */}
            <Link
              to="/"
              onClick={() => setOpenMegaMenu(null)}
              className="inline-flex min-w-0 shrink items-center whitespace-nowrap py-1"
              aria-label="UNITED CORE Home"
            >
              <img
                src={useLightHeader ? siteConfig.logos.onLight : siteConfig.logos.onDark}
                alt={siteConfig.logos.alt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="h-6 w-auto max-w-[180px] object-contain sm:h-7 sm:max-w-none lg:h-8"
              />
            </Link>

            {/* Primary Nav: Home, About (direct link), Services (mega), Projects (mega), Contact */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex xl:gap-2">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                const hasMega = Boolean(item.megaMenu);
                const isMenuOpen = openMegaMenu === item.label;

                return (
                  <div
                    key={item.href}
                    className="relative flex items-center"
                    onMouseEnter={() => (hasMega ? handleEnterMenu(item.label) : setOpenMegaMenu(null))}
                  >
                    <div
                      className={`group relative flex items-center gap-0.5 rounded-none px-3.5 py-2 transition-colors duration-200 ${
                        isMenuOpen
                          ? "bg-concrete text-core-black"
                          : ""
                      }`}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setOpenMegaMenu(null)}
                        onMouseEnter={() => prefetchRoute(item.href)}
                        onFocus={() => prefetchRoute(item.href)}
                        aria-current={isActive ? "page" : undefined}
                        className={`whitespace-nowrap shrink-0 text-[13px] font-bold uppercase tracking-wider transition-colors duration-200 ${
                          isMenuOpen
                            ? "text-core-black"
                            : useLightHeader
                              ? isActive
                                ? "text-core-black"
                                : "text-steel hover:text-core-black"
                              : isActive
                                ? "text-core-white"
                                : "text-core-white/85 hover:text-core-white"
                        }`}
                      >
                        {item.label}
                      </Link>

                      {hasMega && (
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} dropdown menu`}
                          aria-expanded={isMenuOpen}
                          aria-controls={`mega-menu-${item.label.toLowerCase()}`}
                          onClick={() => setOpenMegaMenu(isMenuOpen ? null : item.label)}
                          className={`inline-flex h-6 w-5 items-center justify-center transition-transform duration-200 ${
                            isMenuOpen ? "rotate-180 text-core-black" : ""
                          } ${useLightHeader ? "text-core-black" : "text-core-white"}`}
                        >
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}

                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3.5 bottom-0.5 h-[2px] origin-left bg-core-amber transition-transform duration-200 ${
                          isActive || isMenuOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </nav>

            {/* Primary CTA + Mobile Trigger */}
            <div className="flex shrink-0 items-center gap-4">
              <a
                href={siteConfig.topBar.phoneHref}
                className={`hidden items-center gap-1.5 text-xs font-bold tabular-nums whitespace-nowrap transition-colors xl:inline-flex ${
                  useLightHeader ? "text-steel hover:text-core-black" : "text-core-white/80 hover:text-core-amber"
                }`}
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-core-amber" aria-hidden="true" />
                <span>{siteConfig.topBar.phone}</span>
              </a>

              <div className="hidden lg:block">
                <AngledButton
                  to={siteConfig.primaryCta.href}
                  variant="amber"
                  className="!min-h-[42px] !py-2.5 !pl-5 !pr-7 text-xs"
                >
                  {siteConfig.primaryCta.label}
                </AngledButton>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center lg:hidden clip-angle-tr transition-colors ${
                  useLightHeader
                    ? "bg-concrete text-core-black hover:bg-core-amber"
                    : "bg-core-white/10 text-core-white hover:bg-core-amber hover:text-core-black"
                }`}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Desktop Mega Menu Dropdown for Services and Projects */}
          <AnimatePresence>
            {activeMegaNav?.megaMenu && (
              <motion.div
                key={activeMegaNav.label}
                id={`mega-menu-${activeMegaNav.label.toLowerCase()}`}
                role="region"
                aria-label={`${activeMegaNav.label} submenu`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => handleEnterMenu(activeMegaNav.label)}
                onMouseLeave={handleLeaveMenu}
                className="hidden border-t-2 border-t-core-amber border-b border-b-core-black/15 bg-core-white text-core-black shadow-2xl lg:block"
              >
                <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-12 py-8">
                  {/* Left Overview Card */}
                  <div className="col-span-4 flex flex-col justify-between border-r border-core-black/10 pr-8">
                    <div>
                      <div className="relative h-36 w-full overflow-hidden bg-core-black clip-angle-tr">
                        <img
                          src={activeMegaNav.megaMenu.image}
                          alt={activeMegaNav.megaMenu.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-core-black/75 via-core-black/20 to-transparent" />
                        <span className="absolute bottom-3 left-3 text-[11px] font-bold uppercase tracking-widest text-core-amber">
                          {activeMegaNav.number} — {activeMegaNav.label}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display-expanded text-base font-extrabold uppercase tracking-tight text-core-black">
                        {activeMegaNav.megaMenu.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-steel">
                        {activeMegaNav.megaMenu.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-core-black/10 pt-4">
                      <Link
                        to={activeMegaNav.href}
                        onClick={() => setOpenMegaMenu(null)}
                        className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-core-black hover:underline"
                      >
                        <span>View All {activeMegaNav.label}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        to="/contact"
                        onClick={() => setOpenMegaMenu(null)}
                        className="bg-core-amber pl-3.5 pr-5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-core-black clip-angle-btn transition-colors hover:bg-core-black hover:text-core-white"
                      >
                        Quote
                      </Link>
                    </div>
                  </div>

                  {/* Right Sub-Links Grid */}
                  <div className="col-span-8">
                    <div className="mb-3 flex items-center justify-between border-b border-core-black/10 pb-2">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-steel">
                        {activeMegaNav.label === "Services"
                          ? "Select a Contracting Division"
                          : "Browse Project Portfolio"}
                      </span>
                      <span className="text-[11px] font-semibold text-steel">
                        {activeMegaNav.megaMenu.links.length} Options
                      </span>
                    </div>

                    <ul
                      className={`grid gap-2.5 ${
                        activeMegaNav.megaMenu.links.length > 4 ? "grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      {activeMegaNav.megaMenu.links.map((sub) => {
                        const slug = parseServiceSlug(sub.href);
                        const { num, title } = splitNumberedLabel(sub.label);
                        const isSubActive = pathname === sub.href;

                        return (
                          <li key={sub.href}>
                            <Link
                              to={sub.href}
                              onClick={() => setOpenMegaMenu(null)}
                              className={`group relative flex items-start gap-3.5 p-3 transition-colors duration-200 clip-angle-tr ${
                                isSubActive
                                  ? "bg-concrete"
                                  : "bg-core-white hover:bg-concrete/70"
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`pointer-events-none absolute inset-0 z-20 clip-angle-tr-border transition-colors duration-200 ${
                                  isSubActive
                                    ? "bg-core-black"
                                    : "bg-core-black/12 group-hover:bg-core-black/35"
                                }`}
                              />
                              <div
                                className={`flex h-9 w-9 shrink-0 items-center justify-center transition-colors duration-200 clip-angle-tr ${
                                  isSubActive
                                    ? "bg-core-amber text-core-black"
                                    : "bg-concrete text-core-black group-hover:bg-core-amber"
                                }`}
                              >
                                {slug ? (
                                  <DivisionIcon slug={slug} className="h-4.5 w-4.5" />
                                ) : (
                                  <FolderKanban className="h-4.5 w-4.5" aria-hidden="true" />
                                )}
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="truncate text-sm font-bold text-core-black">
                                    {num && (
                                      <span className="mr-1.5 font-display-expanded text-xs font-extrabold text-steel tabular-nums">
                                        {num}
                                      </span>
                                    )}
                                    {title}
                                  </span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 shrink-0 text-core-black opacity-0 -translate-x-1 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                                    aria-hidden="true"
                                  />
                                </div>
                                {sub.description && (
                                  <p className="mt-0.5 truncate text-xs text-steel">
                                    {sub.description}
                                  </p>
                                )}
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Full-Screen Menu (About is a direct link; Services & Projects have smooth accordions) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: "6%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: "6%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-core-black px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-core-white sm:px-6 lg:hidden"
          >
            <div className="flex items-center justify-between gap-3 border-b border-core-white/15 pb-4">
              <Link to="/" onClick={() => setMobileOpen(false)} aria-label="UNITED CORE Home" className="min-w-0">
                <img
                  src={siteConfig.logos.onDark}
                  alt={siteConfig.logos.alt}
                  className="h-6 w-auto max-w-[180px] object-contain sm:h-7 sm:max-w-none"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-core-white/10 text-core-white clip-angle-tr transition-colors hover:bg-core-amber hover:text-core-black"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-2.5 py-5 sm:gap-3 sm:py-8">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                const isOpen = mobileAccordion === item.label;

                return (
                  <div key={item.href} className="border-b border-core-white/10 pb-3 sm:pb-3.5">
                    <div className="flex items-center justify-between gap-4">
                      <Link
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="group flex min-h-[44px] flex-1 items-baseline gap-3.5 py-1.5"
                      >
                        <span className="font-display-expanded text-base font-bold text-core-amber tabular-nums">
                          {item.number}.
                        </span>
                        <span
                          className={`font-display-expanded text-xl font-extrabold uppercase tracking-tight transition-colors sm:text-2xl ${
                            isActive ? "text-core-amber" : "text-core-white group-hover:text-core-amber"
                          }`}
                        >
                          {item.label}
                        </span>
                      </Link>

                      {item.megaMenu && (
                        <button
                          type="button"
                          onClick={() => setMobileAccordion(isOpen ? null : item.label)}
                          aria-label={`Expand ${item.label} sub-links`}
                          aria-expanded={isOpen}
                          className={`inline-flex h-11 w-11 items-center justify-center clip-angle-tr transition-colors ${
                            isOpen
                              ? "bg-core-amber text-core-black"
                              : "bg-core-white/10 text-core-white"
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {item.megaMenu && isOpen && (
                        <motion.ul
                          key={`mobile-acc-${item.label}`}
                          initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="mt-2.5 space-y-1 overflow-hidden border-l border-core-white/20 pl-4 sm:pl-5"
                        >
                          {item.megaMenu.links.map((sub) => (
                            <li key={sub.href}>
                              <Link
                                to={sub.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[40px] items-center py-1.5 text-sm font-medium text-core-white/85 transition-colors hover:text-core-amber"
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            <div className="space-y-4 border-t border-core-white/15 pt-6">
              <div className="flex flex-col gap-2 text-xs text-core-white/80">
                <a href={siteConfig.topBar.phoneHref} className="hover:text-core-amber">
                  {siteConfig.topBar.phone}
                </a>
                <a href={siteConfig.topBar.emailHref} className="break-words hover:text-core-amber">
                  {siteConfig.topBar.email}
                </a>
                <span className="text-core-white/60">{siteConfig.topBar.officeHours}</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <AngledButton
                  to={siteConfig.primaryCta.href}
                  variant="amber"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  {siteConfig.primaryCta.label}
                </AngledButton>
                <AngledButton
                  href={buildWhatsAppUrl()}
                  external
                  variant="outline-light"
                  showArrow={false}
                  icon={<WhatsAppIcon className="h-[18px] w-[18px]" />}
                  className="w-full"
                >
                  WhatsApp
                </AngledButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
