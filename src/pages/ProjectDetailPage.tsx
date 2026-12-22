import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, MapPin } from "lucide-react";
import { projects } from "../../content";
import { PageHead } from "../components/PageHead";
import { AngledButton } from "../components/AngledButton";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { BlueprintLine } from "../components/BlueprintLine";
import { SlantedReveal } from "../components/SlantedReveal";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetailPage() {
  const shouldReduceMotion = useReducedMotion();
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projects.find((p) => p.slug === slug) : undefined;

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageHead
        title={`${project.title} — UNITED CORE Projects`}
        description={project.summary}
      />

      <section className="bg-concrete pt-24 pb-12 text-core-black sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Link
            to="/projects"
            className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-wider text-steel transition-colors hover:text-core-black"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`px-6 py-1.5 text-xs font-black uppercase tracking-wider clip-angle-slash ${
                    project.status === "completed"
                      ? "bg-core-black text-core-white"
                      : "bg-core-amber text-core-black"
                  }`}
                >
                  {project.status}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-steel">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.location}</span>
                </span>
              </div>

              <h1 className="font-display-expanded mt-4 text-[clamp(1.5rem,4vw,3.5rem)] font-black uppercase leading-[1.04] tracking-tight text-core-black sm:leading-[1.02]">
                {project.title}
              </h1>

              <p className="mt-3 text-sm font-bold uppercase tracking-wider text-steel">
                Client: {project.client} · Division: {project.category}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-core-black">
                {project.description}
              </p>

              <div className="mt-7 sm:mt-8">
                <AngledButton to="/contact" variant="amber" className="w-full sm:w-auto">
                  Request Similar Scope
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
                src={project.image}
                alt={project.imageAlt}
                aspectClass="aspect-[4/3]"
                priority
                clipClass="clip-angle-panel"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-core-white py-14 text-core-black sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <BlueprintLine />
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <SlantedReveal className="lg:col-span-4">
              <h2 className="font-display-expanded text-2xl font-extrabold uppercase tracking-tight text-core-black">
                Executed Scope
              </h2>
            </SlantedReveal>
            <SlantedReveal delay={0.08} className="lg:col-span-8">
              <ol className="divide-y divide-core-black/15 border-y border-core-black/15">
                {project.scopeItems.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3.5 px-2 py-4 transition-colors duration-200 hover:bg-concrete/45 sm:-mx-2 sm:gap-4"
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
    </>
  );
}
