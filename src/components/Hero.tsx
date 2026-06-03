export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end px-6 md:px-12 pb-16 md:pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-mesh" />
      <div className="absolute inset-0 grid-texture" />

      {/* Decorative circle */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full border border-purple-brand/10 translate-x-1/2 pointer-events-none" />
      <div className="absolute top-1/3 right-16 w-[300px] h-[300px] rounded-full border border-purple-brand/8 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-7 animate-fade-up-1">
          <span className="block w-8 h-px bg-purple-light" />
          <span className="text-purple-light text-xs tracking-[3px] uppercase">
            Product Designer · Nigeria
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display font-light text-white leading-[0.93] tracking-[-2px] text-[clamp(52px,9vw,108px)] mb-8 animate-fade-up-2">
          Designing
          <br />
          <em className="text-purple-light not-italic font-light">clarity</em>{" "}
          in
          <br />
          complex systems.
        </h1>

        {/* Sub */}
        <p className="text-white/50 text-base md:text-lg leading-relaxed max-w-md mb-12 animate-fade-up-3">
          I turn business complexity into elegant, usable products — from
          identity verification platforms to workflow tools used by real
          organizations.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 animate-fade-up-4">
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#work")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-purple-brand hover:bg-purple-brand/80 text-white text-sm font-medium rounded-sm transition-all hover:-translate-y-0.5"
          >
            View my work
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-purple-light/30 hover:border-purple-light hover:bg-purple-brand/10 text-purple-light text-sm rounded-sm transition-all"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-6 md:right-12 z-10 flex flex-col items-center gap-3">
        <span className="text-white/25 text-[10px] tracking-[3px] uppercase [writing-mode:vertical-rl]">
          scroll
        </span>
        <div className="w-px h-12 bg-purple-light/20 overflow-hidden">
          <div className="w-full h-full bg-purple-light/60 scroll-pulse" />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-black to-transparent" />
    </section>
  );
}
