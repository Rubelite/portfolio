import { processSteps, tools } from "@/data/content";

export default function Process() {
  return (
    <section
      id="process"
      className="relative bg-purple-deep px-6 md:px-12 py-24 md:py-36 overflow-hidden"
    >
      {/* Watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 font-heading font-extrabold text-[clamp(100px,18vw,220px)] text-purple-brand/5 tracking-[-8px] select-none pointer-events-none leading-none whitespace-nowrap">
        PROCESS
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
          {/* Left — header */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="block w-6 h-px bg-purple-light" />
              <span className="text-purple-light text-[10px] tracking-[3px] uppercase">
                How I work
              </span>
            </div>
            <h2 className="font-display font-light text-white text-[clamp(36px,5vw,60px)] leading-[1.05] tracking-tight mb-5">
              Design
              <br />
              <em className="text-purple-light">process</em>
            </h2>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs">
              Every project follows a disciplined, research-grounded approach —
              from ambiguity to shipped clarity.
            </p>
          </div>

          {/* Right — steps */}
          <div>
            {processSteps.map((step, i) => (
              <div
                key={step.num}
                className={`flex gap-6 py-7 ${
                  i < processSteps.length - 1
                    ? "border-b border-purple-light/10"
                    : ""
                }`}
              >
                <span className="font-heading font-bold text-purple-light/50 text-xs tracking-[2px] shrink-0 pt-0.5">
                  {step.num}
                </span>
                <div>
                  <h3 className="text-white font-medium text-base mb-2">
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools grid */}
        <div className="mt-16 md:mt-20">
          <p className="text-purple-light text-[10px] tracking-[2px] uppercase mb-6">
            Tools & methods
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="p-5 bg-purple-brand/8 border border-purple-brand/20 rounded-sm hover:border-purple-brand/40 hover:bg-purple-brand/12 transition-colors"
              >
                <p className="text-2xl mb-3">{tool.icon}</p>
                <p className="text-white font-medium text-sm mb-1.5">
                  {tool.name}
                </p>
                <p className="text-white/40 text-xs leading-relaxed">
                  {tool.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
