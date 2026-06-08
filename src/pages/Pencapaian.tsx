import { useEffect, useState, useCallback } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const achievements = [
  {
    judul: "IT Support Intern – PT Wisesa Consulting Indonesia",
    tahun: "2025",
    icon: "💼",
    deskripsi: "Melaksanakan praktik kerja di divisi DCT Support serta mendapatkan surat rekomendasi kerja dengan penilaian kinerja baik.",
    file: "/files/wisesa.pdf",
    strip: "#6d597a",
    iconBg: "rgba(109,89,122,0.1)",
    badge: "#6d597a",
  },
  {
    judul: "Praktik Kerja Lapangan – Kemenko PMK RI",
    tahun: "2025",
    icon: "🏛️",
    deskripsi: "Melaksanakan magang selama 3 bulan di lingkungan instansi pemerintah, dengan fokus pada administrasi dan pengolahan data.",
    file: "/files/pmk.pdf",
    strip: "#355070",
    iconBg: "rgba(53,80,112,0.1)",
    badge: "#355070",
  },
  {
    judul: "Sertifikat Kompetensi BNSP",
    tahun: "2025",
    icon: "🏅",
    deskripsi: "Sertifikasi nasional dalam pengoperasian aplikasi perkantoran (Microsoft Office) sebagai standar kesiapan kerja profesional.",
    file: "/files/BNSP.pdf",
    strip: "#e56b6f",
    iconBg: "rgba(229,107,111,0.1)",
    badge: "#e56b6f",
  },
  {
    judul: "Pelatihan Rekayasa Perangkat Lunak (RPL)",
    tahun: "2024",
    icon: "📚",
    deskripsi: "Pelatihan intensif 40 jam mencakup algoritma, pemrograman berorientasi objek (OOP), database, dan pengembangan web dasar.",
    file: "/files/pelatihan.pdf",
    strip: "#355070",
    iconBg: "rgba(53,80,112,0.1)",
    badge: "#355070",
  },
  {
    judul: "UI/UX Design – Wireframing dengan Figma",
    tahun: "2024",
    icon: "🎨",
    deskripsi: "Mempelajari pembuatan wireframe untuk mendukung perancangan tampilan aplikasi dan website.",
    file: "/files/figma.pdf",
    strip: "#b07d55",
    iconBg: "rgba(176,125,85,0.1)",
    badge: "#b07d55",
  },
];

type Achievement = typeof achievements[0];

function CertModal({ item, onClose }: { item: Achievement; onClose: () => void }) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full flex flex-col rounded-2xl overflow-hidden"
        style={{ maxWidth: 860, maxHeight: "92vh", background: "white", boxShadow: "0 32px 80px rgba(0,0,0,0.35)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-5 py-4 flex-shrink-0" style={{ borderBottom: "1px solid #f0f0f0", background: "white" }}>
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-2xl">{item.icon}</span>
            <div className="min-w-0">
              <p className="font-bold text-sm leading-tight truncate" style={{ color: item.strip }}>{item.judul}</p>
              <p className="text-xs" style={{ color: "#aaa" }}>{item.tahun}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0 ml-3">
            <a
              href={item.file}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200"
              style={{ background: item.strip, color: "white", textDecoration: "none" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.85"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            >
              <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
              Unduh
            </a>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200"
              style={{ background: "#f5f5f5", color: "#666", border: "none", cursor: "pointer" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e56b6f"; (e.currentTarget as HTMLElement).style.color = "white"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#f5f5f5"; (e.currentTarget as HTMLElement).style.color = "#666"; }}
              aria-label="Tutup"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          </div>
        </div>

        {/* Color strip */}
        <div style={{ height: 4, background: item.strip, flexShrink: 0 }} />

        {/* Content — iframe on desktop, link card on mobile */}
        {isMobile ? (
          <div className="flex flex-col items-center justify-center gap-5 px-6 py-10">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl" style={{ background: `${item.strip}15` }}>
              {item.icon}
            </div>
            <div className="text-center">
              <p className="font-bold text-base mb-1" style={{ color: item.strip }}>{item.judul}</p>
              <p className="text-sm" style={{ color: "#aaa" }}>{item.tahun}</p>
            </div>
            <p className="text-sm text-center" style={{ color: "#777" }}>{item.deskripsi}</p>
            <div className="flex flex-col gap-3 w-full max-w-xs">
              <a
                href={item.file}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all duration-200"
                style={{ background: item.strip, textDecoration: "none", boxShadow: `0 6px 16px ${item.strip}40` }}
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                Buka Sertifikat
              </a>
              <a
                href={item.file}
                download
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm transition-all duration-200"
                style={{ background: "#f5f5f5", color: "#555", textDecoration: "none", border: "1px solid #e8e8e8" }}
              >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                Unduh PDF
              </a>
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0" style={{ background: "#f0f0f0" }}>
            <iframe
              src={`${item.file}#toolbar=1&view=FitH`}
              title={item.judul}
              style={{ width: "100%", height: "100%", minHeight: 480, border: "none", display: "block" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Pencapaian() {
  useScrollAnimation();
  const [heroVisible, setHeroVisible] = useState(false);
  const [activeItem, setActiveItem] = useState<Achievement | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleClose = useCallback(() => setActiveItem(null), []);

  return (
    <main>
      {activeItem && <CertModal item={activeItem} onClose={handleClose} />}

      {/* ══════════ HERO BANNER ══════════ */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #6d597a, #355070)",
          paddingTop: "120px",
          paddingBottom: "60px",
          textAlign: "center",
        }}
      >
        <div className="absolute rounded-full pointer-events-none animate-blob-1"
          style={{ width: 350, height: 350, background: "rgba(234,172,139,0.1)", filter: "blur(80px)", top: -80, right: -80 }} />
        <div className="absolute rounded-full pointer-events-none animate-blob-2"
          style={{ width: 250, height: 250, background: "rgba(229,107,111,0.1)", filter: "blur(60px)", bottom: -60, left: -60 }} />

        {[{ top: "20%", left: "8%" }, { top: "60%", right: "10%" }, { top: "35%", right: "20%" }].map((pos, i) => (
          <span key={i} className="absolute text-2xl pointer-events-none"
            style={{ ...pos, color: "rgba(234,172,139,0.5)", animation: `sparkle ${3 + i}s ease-in-out ${i * 1.2}s infinite` }}>
            ✦
          </span>
        ))}

        <div className="relative z-10"
          style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(-20px)", transition: "all 0.8s ease" }}>
          <div className="inline-flex items-center justify-center rounded-2xl mb-5"
            style={{ width: 72, height: 72, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", fontSize: 32, animation: "icon-float 3s ease-in-out infinite" }}>
            🏆
          </div>
          <h1 className="font-black text-white mb-3" style={{ fontSize: "clamp(26px, 5vw, 40px)" }}>
            Pencapaian & Sertifikat
          </h1>
          <p className="mx-auto text-sm leading-relaxed"
            style={{ color: "rgba(255,255,255,0.75)", maxWidth: 540 }}>
            Berikut pengalaman dan sertifikasi yang mencerminkan kesiapan saya dalam bidang Teknologi Informasi dan administrasi profesional.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 w-full" style={{ lineHeight: 0, zIndex: 10 }}>
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"
            style={{ display: "block", width: "100%", height: 60 }}>
            <path fill="#f8f7fb" d="M0,40L80,36C160,32,320,24,480,24C640,24,800,32,960,36C1120,40,1280,40,1360,40L1440,40V60H0Z" />
          </svg>
        </div>
      </section>

      {/* ══════════ CARDS GRID ══════════ */}
      <section style={{ background: "#f8f7fb", paddingTop: 60, paddingBottom: 80 }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-5">
            {achievements.map((item, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden bg-white transition-all duration-300 scroll-animate flex flex-col"
                style={{ border: "1px solid #e8e8e8", boxShadow: "0 4px 14px rgba(0,0,0,0.06)", animationDelay: `${i * 0.1}s`, transitionDelay: `${i * 0.1}s` }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-8px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 18px 40px rgba(0,0,0,0.12)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 14px rgba(0,0,0,0.06)"; }}
              >
                <div style={{ height: 5, background: item.strip, width: "100%" }} />

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl animate-icon-float"
                      style={{ background: item.iconBg, animationDelay: `${i * 0.4}s` }}>
                      {item.icon}
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: item.badge }}>
                      {item.tahun}
                    </span>
                  </div>

                  <h3 className="font-bold text-base mb-2" style={{ color: item.strip }}>
                    {item.judul}
                  </h3>

                  <p className="text-sm flex-1 leading-relaxed mb-4" style={{ color: "#666" }}>
                    {item.deskripsi}
                  </p>

                  <button
                    onClick={() => setActiveItem(item)}
                    className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all duration-200 w-fit cursor-pointer"
                    style={{ background: item.strip, border: "none" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.85"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                  >
                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                    Lihat Sertifikat
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ QUOTE SECTION ══════════ */}
      <section className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #355070, #6d597a)", padding: "60px 24px", textAlign: "center" }}>
        <div className="absolute rounded-full pointer-events-none"
          style={{ width: 300, height: 300, background: "rgba(234,172,139,0.08)", filter: "blur(60px)", top: -80, right: -80, animation: "blob-move-1 10s ease-in-out infinite" }} />
        <div className="max-w-2xl mx-auto relative scroll-animate">
          <div className="text-5xl mb-5" style={{ animation: "icon-float 3s ease-in-out infinite" }}>🌟</div>
          <blockquote className="font-bold text-white mb-3"
            style={{ fontSize: "clamp(18px, 3vw, 26px)", lineHeight: 1.5 }}>
            "Continuously learning, ready to grow."
          </blockquote>
          <p className="text-sm" style={{ color: "rgba(234,172,139,0.8)" }}>— Keyla Annaufa</p>
        </div>
      </section>
    </main>
  );
}
