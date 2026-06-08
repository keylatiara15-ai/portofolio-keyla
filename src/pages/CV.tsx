import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const PROFILE_PHOTO = "/profile-about.jpg?v=1";

const biodata = [
  { label: "Nama", value: "Keyla Annaufa" },
  { label: "TTL", value: "Jakarta, 25 April 2007" },
  { label: "Jurusan", value: "Rekayasa Perangkat Lunak" },
  { label: "Sekolah", value: "SMK YP IPPI Petojo" },
  { label: "Email", value: "keylatiara15@gmail.com" },
  { label: "Telepon", value: "+62 858-9451-7604" },
  { label: "Alamat", value: "Jakarta, Indonesia" },
];

const technicalSkills = [
  "Helpdesk System",
  "Remote Support",
  "Application Testing",
  "Monitoring SLA",
  "SQL Database",
  "Microsoft Office",
  "Data Processing",
  "Administrative Support",
  "HTML & CSS Basic",
  "UI/UX Basic (Figma)",
];

const softSkills = ["Communication", "Teamwork", "Problem Solving", "Adaptability", "Attention to Detail", "Time Management"];

const certificates = [
  "Sertifikat Kompetensi BNSP (Badan Nasional Sertifikasi Profesi)",
  "Pelatihan Rekayasa Perangkat Lunak – P4 Jakarta Pusat",
  "Webinar UI/UX – Figma",
];

const experiences = [
  {
    title: "IT Implementation & Application Support Intern",
    place: "PT Wisesa Consulting Indonesia",
    period: "Agustus 2025 – Januari 2026",
    color: "#6d597a",
    bullets: [
      "Mendukung operasional Divisi DCT Support dalam penanganan kebutuhan pengguna.",
      "Mengelola dan menindaklanjuti tiket keluhan pengguna melalui sistem helpdesk.",
      "Memberikan remote support untuk penyelesaian kendala aplikasi.",
      "Membantu proses implementasi aplikasi sesuai kebutuhan operasional pengguna.",
      "Melakukan pengujian aplikasi untuk memastikan fungsi sistem berjalan dengan baik.",
      "Memantau progres penyelesaian tiket sesuai standar SLA.",
      "Mengolah dan mengelola data menggunakan SQL Database dasar.",
      "Menyusun laporan rekapitulasi tiket secara berkala.",
      "Berkoordinasi dengan pengguna dan tim developer terkait kebutuhan serta permasalahan sistem.",
    ],
  },
  {
    title: "Administrative Intern",
    place: "Kementerian Koordinator Bidang Pembangunan Manusia dan Kebudayaan Republik Indonesia",
    period: "Mei 2025 – Agustus 2025",
    color: "#355070",
    bullets: [
      "Membantu pelaksanaan kegiatan administrasi dan operasional kantor.",
      "Mengelola dokumen, arsip, dan data administrasi secara sistematis.",
      "Mendukung proses pengolahan data dan penyusunan laporan.",
      "Berpartisipasi dalam koordinasi kegiatan administrasi antar bagian.",
      "Mengembangkan kemampuan komunikasi, kerja sama tim, dan profesionalisme kerja.",
    ],
  },
];

function SidebarCard({ title, headerColor, children }: { title: string; headerColor: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl overflow-hidden scroll-animate" style={{ border: "1px solid #e8e8e8", boxShadow: "0 4px 14px rgba(0,0,0,0.06)", background: "white" }}>
      <div className="px-4 py-3 font-bold text-sm text-white" style={{ background: headerColor }}>{title}</div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function BulletItem({ text, color }: { text: string; color?: string }) {
  return (
    <li className="flex items-start gap-2 text-sm mb-2 leading-relaxed" style={{ color: "#555" }}>
      <span className="mt-1 flex-shrink-0 rounded-full" style={{ width: 8, height: 8, background: color || "#eaac8b", display: "inline-block" }} />
      {text}
    </li>
  );
}

export default function CV() {
  useScrollAnimation();
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <main>
      {/* ══════════ CV HERO ══════════ */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #6d597a, #355070)", paddingTop: "120px", paddingBottom: "60px", textAlign: "center" }}
      >
        <div className="absolute rounded-full pointer-events-none animate-blob-1" style={{ width: 400, height: 400, background: "rgba(234,172,139,0.1)", filter: "blur(80px)", top: -100, right: -100 }} />
        <div className="absolute rounded-full pointer-events-none animate-blob-2" style={{ width: 300, height: 300, background: "rgba(229,107,111,0.08)", filter: "blur(60px)", bottom: -80, left: -80 }} />

        <div
          className="relative z-10"
          style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(-20px)", transition: "all 0.8s ease" }}
        >
          <div className="relative inline-block mb-4">
            <img
              src={PROFILE_PHOTO}
              alt="Keyla Annaufa"
              className="rounded-full object-cover"
              style={{ width: 120, height: 120, objectPosition: "center 25%", border: "5px solid #eaac8b", boxShadow: "0 12px 32px rgba(0,0,0,0.3)", animation: "pulse-glow 3s ease-in-out infinite" }}
            />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: "#e56b6f", color: "white", boxShadow: "0 4px 12px rgba(229,107,111,0.5)" }}>✓</div>
          </div>

          <h1 className="font-black text-white mb-2" style={{ fontSize: "clamp(26px, 5vw, 38px)" }}>Keyla Annaufa</h1>
          <p className="font-bold mb-4" style={{ color: "#eaac8b", fontSize: 15 }}>Rekayasa Perangkat Lunak · SMK YP IPPI Petojo</p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <a href="tel:+6285894517604" className="flex items-center gap-1 text-sm transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "white"}
              onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.75)"}>
              📞 +62 858-9451-7604
            </a>
            <a href="mailto:keylatiara15@gmail.com" className="flex items-center gap-1 text-sm transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "white"}
              onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.75)"}>
              ✉️ keylatiara15@gmail.com
            </a>
            <span className="flex items-center gap-1 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>📍 Jakarta, Indonesia</span>
          </div>

          <a
            href="/files/cv-keyla.pdf?v=4"
            download
            className="btn-shine inline-flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm text-white transition-all duration-300"
            style={{ background: "#e56b6f", boxShadow: "0 6px 18px rgba(229,107,111,0.4)", textDecoration: "none" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#c9575a"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#e56b6f"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
          >
            ⬇ Download CV Lengkap
          </a>
        </div>
      </section>

      {/* ══════════ CV BODY ══════════ */}
      <section style={{ background: "#f8f7fb", paddingTop: 60, paddingBottom: 60 }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 items-start">

            {/* ── SIDEBAR ── */}
            <div className="flex flex-col gap-5">
              <SidebarCard title="👤 Biodata" headerColor="#355070">
                {biodata.map((item) => (
                  <div key={item.label} className="mb-3">
                    <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#aaa" }}>{item.label}</div>
                    <div className="text-sm font-semibold" style={{ color: "#222" }}>{item.value}</div>
                  </div>
                ))}
              </SidebarCard>

              <SidebarCard title="💻 Kemampuan Teknis" headerColor="#e56b6f">
                <ul className="list-none p-0 m-0">
                  {technicalSkills.map((s) => <BulletItem key={s} text={s} color="#e56b6f" />)}
                </ul>
              </SidebarCard>

              <SidebarCard title="🤝 Kemampuan Non-Teknis" headerColor="#355070">
                <ul className="list-none p-0 m-0">
                  {softSkills.map((s) => <BulletItem key={s} text={s} />)}
                </ul>
              </SidebarCard>

              <SidebarCard title="🏆 Pelatihan & Sertifikasi" headerColor="#6d597a">
                <ul className="list-none p-0 m-0">
                  {certificates.map((c) => <BulletItem key={c} text={c} color="#6d597a" />)}
                </ul>
              </SidebarCard>
            </div>

            {/* ── MAIN CONTENT ── */}
            <div className="md:col-span-2 flex flex-col gap-8">

              {/* Profil Singkat */}
              <div className="scroll-animate">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background: "rgba(229,107,111,0.1)" }}>✨</div>
                  <span className="font-bold text-lg" style={{ color: "#355070" }}>Profil Singkat</span>
                  <div className="flex-1 h-px" style={{ background: "rgba(53,80,112,0.15)" }} />
                </div>
                <div
                  className="rounded-2xl p-5"
                  style={{ background: "white", border: "1px solid #e8e8e8", boxShadow: "0 3px 10px rgba(0,0,0,0.05)" }}
                >
                  <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
                    Fresh graduate Rekayasa Perangkat Lunak dengan pengalaman magang di Kementerian Koordinator Bidang Pembangunan Manusia dan Kebudayaan dan perusahaan teknologi sebagai IT Support dan Application Support. Berpengalaman dalam menangani tiket keluhan user, memberikan dukungan teknis secara remote, serta mengelola dan menganalisis data menggunakan SQL. Terbiasa bekerja dengan sistem helpdesk, memiliki kemampuan problem solving, serta teliti dalam pengolahan data. Didukung sertifikasi BNSP, saya siap bekerja secara profesional, cepat beradaptasi, dan terus berkembang di dunia kerja.
                  </p>
                </div>
              </div>

              {/* Pendidikan */}
              <div className="scroll-animate">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background: "rgba(53,80,112,0.1)" }}>🎓</div>
                  <span className="font-bold text-lg" style={{ color: "#355070" }}>Pendidikan</span>
                  <div className="flex-1 h-px" style={{ background: "rgba(53,80,112,0.15)" }} />
                </div>

                <div
                  className="flex items-center gap-4 rounded-2xl p-4 transition-all duration-300"
                  style={{ background: "white", border: "1px solid #e8e8e8", boxShadow: "0 3px 10px rgba(0,0,0,0.05)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 3px 10px rgba(0,0,0,0.05)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: "rgba(53,80,112,0.1)" }}>🏫</div>
                  <div className="flex-1">
                    <div className="font-bold text-base" style={{ color: "#222" }}>SMK YP IPPI PETOJO</div>
                    <div className="font-semibold text-sm" style={{ color: "#e56b6f" }}>Rekayasa Perangkat Lunak</div>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: "#355070", whiteSpace: "nowrap" }}>
                    2026
                  </span>
                </div>
              </div>

              {/* Pengalaman Kerja */}
              <div className="scroll-animate delay-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background: "rgba(53,80,112,0.1)" }}>💼</div>
                  <span className="font-bold text-lg" style={{ color: "#355070" }}>Pengalaman Kerja</span>
                  <div className="flex-1 h-px" style={{ background: "rgba(53,80,112,0.15)" }} />
                </div>

                <div className="relative pl-6" style={{ borderLeft: "2.5px solid #eaac8b" }}>
                  {experiences.map((exp, i) => (
                    <div key={i} className="relative mb-6 last:mb-0 scroll-animate" style={{ transitionDelay: `${i * 0.1}s` }}>
                      <div
                        className="absolute timeline-dot-animated rounded-full"
                        style={{ left: -33, top: 14, width: 14, height: 14, background: exp.color, border: "3px solid white" }}
                      />
                      <div
                        className="rounded-2xl p-4 transition-all duration-300"
                        style={{ background: "white", border: "1px solid #e8e8e8", boxShadow: "0 3px 10px rgba(0,0,0,0.05)" }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 3px 10px rgba(0,0,0,0.05)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
                          <span className="font-bold text-sm" style={{ color: "#222" }}>{exp.title}</span>
                          <span className="text-xs font-bold px-2 py-1 rounded-full text-white flex-shrink-0" style={{ background: exp.color }}>{exp.period}</span>
                        </div>
                        <div className="text-xs font-bold mb-3" style={{ color: exp.color }}>{exp.place}</div>
                        <ul className="list-none p-0 m-0">
                          {exp.bullets.map((b, bi) => (
                            <li key={bi} className="flex items-start gap-2 text-xs text-gray-500 mb-2 leading-relaxed">
                              <span className="rounded-full flex-shrink-0 mt-1" style={{ width: 6, height: 6, background: exp.color, display: "inline-block" }} />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
