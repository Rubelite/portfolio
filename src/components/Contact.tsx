const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "Behance", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "Twitter / X", href: "#" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-purple-deep px-6 md:px-12 py-24 md:py-36 text-center relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-brand/8 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-2.5 mb-5">
          <span className="block w-6 h-px bg-purple-light" />
          <span className="text-purple-light text-[10px] tracking-[3px] uppercase">
            Let&apos;s work together
          </span>
          <span className="block w-6 h-px bg-purple-light" />
        </div>

        <h2 className="font-display font-light text-white text-[clamp(36px,6vw,72px)] leading-[1.05] tracking-tight mb-5">
          Have a project
          <br />
          in <em className="text-purple-light">mind?</em>
        </h2>

        <p className="text-white/45 text-base leading-relaxed mb-10 max-w-md mx-auto">
          I&apos;m open to product design roles, freelance projects, and design
          collaborations. If you&apos;re building something that needs clarity,
          let&apos;s talk.
        </p>

        <a
          href="mailto:mercy@example.com"
          className="inline-block font-display font-light text-white text-[clamp(22px,3.5vw,44px)] tracking-tight border-b border-purple-light/30 hover:border-purple-light hover:text-purple-light pb-1 transition-all mb-12"
        >
          mercy@example.com
        </a>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="text-white/35 hover:text-purple-light text-xs tracking-[2px] uppercase transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 mt-12 px-4 py-2 bg-purple-brand/15 border border-purple-brand/25 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 block animate-pulse" />
          <span className="text-white/60 text-xs tracking-wide">
            Available for new projects
          </span>
        </div>
      </div>
    </section>
  );
}
