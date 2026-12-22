import { homeContent } from "../../../content";
import { BlueprintLine } from "../BlueprintLine";
import { SlantedReveal } from "../SlantedReveal";

export function SectorsSection() {
  const { sectors } = homeContent;

  return (
    <section
      id="level-sectors"
      className="bg-concrete py-20 text-core-black sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <SlantedReveal className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-steel">
              {sectors.eyebrow}
            </p>
            <h2 className="font-display-expanded mt-3 text-[clamp(1.65rem,3.3vw,3rem)] font-extrabold uppercase leading-[1.03] tracking-tight text-core-black">
              {sectors.heading}
            </h2>
          </SlantedReveal>
          <SlantedReveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <p className="text-sm leading-relaxed text-steel sm:text-base">
              {sectors.lead}
            </p>
          </SlantedReveal>
        </div>

        <BlueprintLine className="mt-10" />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {sectors.items.map((sector, idx) => (
            <SlantedReveal key={sector.number} delay={idx * 0.05}>
              <article className="group flex h-full flex-col justify-between border border-core-black/15 bg-core-white p-7 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-core-black hover:shadow-lg clip-angle-panel">
                <div>
                  <div className="flex items-center justify-between border-b border-core-black/10 pb-4">
                    <span className="font-display-expanded text-lg font-black text-core-black tabular-nums">
                      {sector.number}
                    </span>
                    <span className="h-2 w-10 bg-core-amber clip-angle-slash transition-transform duration-300 group-hover:scale-x-125 origin-right" aria-hidden="true" />
                  </div>
                  <h3 className="font-display-expanded mt-6 text-lg font-extrabold uppercase leading-snug tracking-tight text-core-black">
                    {sector.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel">
                    {sector.description}
                  </p>
                </div>
              </article>
            </SlantedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
