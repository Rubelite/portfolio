import { caseStudies } from "@/data/content";
import CaseCard from "./CaseCard";

export default function Work() {
  return (
    <section id="work" className="bg-brand-black px-6 md:px-12 py-24 md:py-36">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="block w-6 h-px bg-purple-light" />
              <span className="text-purple-light text-[10px] tracking-[3px] uppercase">
                Selected work
              </span>
            </div>
            <h2 className="font-display font-light text-white text-[clamp(36px,5vw,60px)] leading-[1.05] tracking-tight">
              Case <em className="text-purple-light">studies</em>
            </h2>
          </div>
          <p className="text-white/35 text-sm leading-relaxed max-w-xs">
            Each project is a 90-second read. Click any card to expand the full
            case study.
          </p>
        </div>

        {/* Case cards */}
        <div className="flex flex-col gap-px">
          {caseStudies.map((study, i) => (
            <CaseCard key={study.id} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
