export default function Footer() {
  return (
    <footer style={{ background: "#355070" }} className="py-8 text-center">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-white/40 text-sm">✦</span>
          <p className="text-white/80 text-sm font-medium">
            © 2026 Portofolio{" "}
            <span className="text-white font-bold">Keyla Annaufa</span>
          </p>
          <span className="text-white/40 text-sm">✦</span>
        </div>
        <p className="text-white/60 text-xs font-medium tracking-wider uppercase mb-4">
          Rekayasa Perangkat Lunak
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="tel:+6285894517604"
            className="text-white/50 hover:text-white/90 text-xs transition-colors duration-200"
          >
            +62 858-9451-7604
          </a>
          <span className="text-white/30">·</span>
          <a
            href="mailto:keylatiara15@gmail.com"
            className="text-white/50 hover:text-white/90 text-xs transition-colors duration-200"
          >
            keylatiara15@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
