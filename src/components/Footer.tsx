export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-black border-t border-purple-light/8 px-6 md:px-12 py-7">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/25 text-xs">
          © {year} Mercy · Product Designer · Nigeria
        </p>
        <p className="text-white/20 text-xs">
          Built for recruiters who read in 90 seconds.
        </p>
      </div>
    </footer>
  );
}
