import { skills } from "@/data/content";

const stats = [
  { num: "4+", label: "Projects shipped" },
  { num: "3+", label: "Years designing" },
  { num: "1co", label: "IDcode Nigeria Ltd" },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-purple-deep px-6 md:px-12 py-24 md:py-36"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20 items-center">
        {/* Visual */}
        <div className="relative aspect-[4/5] max-w-sm w-full mx-auto md:mx-0">
          {/* Main card */}
          <div className="w-full h-full rounded-sm overflow-hidden bg-gradient-to-br from-purple-mid via-purple-brand to-purple-deep flex items-center justify-center relative">
            <span className="font-display text-[160px] font-light text-white/5 select-none">
              M
            </span>
            {/* Overlay grid */}
            <div className="absolute inset-0 grid-texture opacity-30" />
          </div>

          {/* Tag card */}
          <div className="absolute bottom-6 left-6 bg-brand-black/85 backdrop-blur-sm border border-purple-light/20 rounded-sm px-4 py-3">
            <p className="text-white text-sm font-medium">Mercy</p>
            <p className="text-purple-light text-xs mt-0.5">
              Product Designer · IDcode Nigeria Limited
            </p>
          </div>

          {/* Accent square */}
          <div className="absolute -top-3 -right-3 w-20 h-20 border border-purple-brand/30 rounded-sm" />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-7">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="block w-6 h-px bg-purple-light" />
              <span className="text-purple-light text-[10px] tracking-[3px] uppercase">
                About me
              </span>
            </div>
            <h2 className="font-display font-light text-white text-[clamp(36px,5vw,60px)] leading-[1.05] tracking-[-1px]">
              Problem solver.
              <br />
              <em className="text-purple-light">People first.</em>
            </h2>
          </div>

          <p className="text-white/65 leading-relaxed text-base">
            I&apos;m a product designer based in Nigeria with a focus on
            building digital products that are simple, transparent, and
            trustworthy. My work spans identity systems, workflow platforms, and
            service marketplaces.
          </p>
          <p className="text-white/65 leading-relaxed text-base">
            I believe design is not decoration — it&apos;s how people experience
            solutions to real problems. Every interface I build earns its
            pixels.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-5 pt-2">
            {stats.map((s) => (
              <div key={s.label} className="border-t border-purple-light/20 pt-4">
                <p className="font-heading font-bold text-2xl text-white tracking-tight">
                  {s.num}
                </p>
                <p className="text-white/40 text-xs mt-1 leading-tight">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div>
            <p className="text-purple-light text-[10px] tracking-[2px] uppercase mb-3">
              Skills
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 bg-purple-brand/20 border border-purple-brand/30 rounded-full text-purple-light text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Resume CTA */}
          <a
            href="#"
            className="self-start inline-flex items-center gap-2 text-sm text-purple-light border-b border-purple-light/30 hover:border-purple-light pb-0.5 transition-colors mt-1"
          >
            Download résumé
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v7M2 8l4 3 4-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
