import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import { projects, ProjectStatus } from "../../content";
import { PageHead } from "../components/PageHead";
import { AngledButton } from "../components/AngledButton";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { BlueprintLine } from "../components/BlueprintLine";
import { SectionLabel } from "../components/SectionLabel";
import { SlantedReveal } from "../components/SlantedReveal";

type FilterStatus = "all" | ProjectStatus;

export function ProjectsPage() {
  const shouldReduceMotion = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get("status");
  const initialFilter: FilterStatus =
    initialParam === "completed" || initialParam === "ongoing" ? initialParam : "all";

  const [filter, setFilter] = useState<FilterStatus>(initialFilter);

  useEffect(() => {
    const param = searchParams.get("status");
    if (param === "completed" || param === "ongoing") {
      setFilter(param);
    } else if (!param) {
      setFilter("all");
    }
  }, [searchParams]);

  const selectFilter = (next: FilterStatus) => {
    setFilter(next);
    if (next === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ status: next });
    }
  };

  const filteredProjects = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.status === filter);
  }, [filter]);

  return (
    <>
      <PageHead
        title="Projects — UNITED CORE General Contracting"
        description="Explore completed and ongoing residential, commercial, industrial, and infrastructure projects by UNITED CORE."
      />

      {/* Hero */}
      <section className="bg-concrete pt-24 pb-12 text-core-black sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel number="04" label="Project Portfolio" />
            <h1 className="font-display-expanded mt-4 text-[clamp(1.5rem,4.2vw,3.85rem)] font-black uppercase leading-[1.04] tracking-[-0.02em] text-core-black sm:leading-[1.02]">
              Completed &amp; Ongoing Projects
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-steel sm:mt-5 sm:text-lg">
              Contracting execution across residential, commercial, industrial, and infrastructure developments.
            </p>

            {/* Status Filter Controls */}
            <div
              role="group"
              aria-label="Filter projects by status"
              className="relative mt-6 flex w-full max-w-full gap-1 bg-core-white p-1 clip-angle-tr sm:mt-8 sm:inline-flex sm:w-auto"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-core-black/20 clip-angle-tr-border"
              />
              {(
                [
                  { id: "all", label: "All Projects" },
                  { id: "completed", label: "Completed" },
                  { id: "ongoing", label: "Ongoing" },
                ] as const
              ).map((tab) => {
                const isSelected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => selectFilter(tab.id)}
                    aria-pressed={isSelected}
                    className={`relative z-10 min-h-[40px] flex-1 px-2 py-2 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors active:scale-[0.98] sm:flex-initial sm:px-4 sm:text-xs ${
                      isSelected ? "text-core-black" : "text-steel hover:text-core-black"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-filter-active"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        aria-hidden="true"
                        className="absolute inset-0 bg-core-amber"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid or Honest Empty State */}
      <section className="bg-core-white py-14 text-core-black sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <BlueprintLine />

          {filteredProjects.length === 0 ? (
            <SlantedReveal>
              <div className="relative mt-10 bg-concrete/45 p-6 clip-angle-panel sm:mt-12 sm:p-12">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-panel-border"
                />
                <SectionLabel number="00" label="Portfolio Directory" />
                <h2 className="font-display-expanded mt-4 text-xl font-extrabold uppercase tracking-tight text-core-black sm:text-2xl">
                  Project Records Pending Publication
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-steel sm:text-base">
                  No project case entries are currently published in the portfolio directory. Once project records are added to the site content data, completed and ongoing works will appear here with status filters and dedicated specification pages.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                  <AngledButton to="/services" variant="amber" className="w-full sm:w-auto">
                    Explore Services
                  </AngledButton>
                  <AngledButton to="/contact" variant="outline-dark" className="w-full sm:w-auto">
                    Get a Quote
                  </AngledButton>
                </div>
              </div>
            </SlantedReveal>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project, idx) => (
                  <SlantedReveal key={project.slug} delay={idx * 0.05}>
                    <article className="group relative flex h-full flex-col justify-between bg-concrete/35 clip-angle-panel transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-xl">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-panel-border transition-colors duration-250 group-hover:bg-core-black"
                      />
                      <div>
                        <Link to={`/projects/${project.slug}`} className="block overflow-hidden">
                          <ArchitecturalImage
                            src={project.image}
                            alt={project.imageAlt}
                            aspectClass="aspect-[16/10]"
                            clipClass=""
                            className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                          />
                        </Link>

                        <div className="p-5 sm:p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-core-black/10 pb-3">
                            <span
                              className={`px-5 py-1.5 text-[11px] font-bold uppercase tracking-wider clip-angle-slash ${
                                project.status === "completed"
                                  ? "bg-core-black text-core-white"
                                  : "bg-core-amber text-core-black"
                              }`}
                            >
                              {project.status}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-steel">
                              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{project.location}</span>
                            </span>
                          </div>

                          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-steel">
                            Client: {project.client}
                          </p>
                          <h2 className="font-display-expanded mt-1.5 text-xl font-extrabold uppercase leading-snug tracking-tight text-core-black">
                            <Link to={`/projects/${project.slug}`} className="hover:underline">
                              {project.title}
                            </Link>
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-steel">
                            {project.summary}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-core-black/15 bg-core-white px-5 py-3.5 sm:px-6 sm:py-4">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-core-black transition-colors hover:text-steel"
                        >
                          <span>Explore More</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  </SlantedReveal>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </>
  );
}
