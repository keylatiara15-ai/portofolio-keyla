import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { useScrollAnimation, useSkillBars } from "@/hooks/useScrollAnimation";

const PHOTO_HERO = "/profile-hero.jpg?v=2";
const PHOTO_ABOUT = "/profile-about.jpg?v=1";

type ProjectData = { icon: string; color: string; title: string; desc: string; tags: string[]; detail: string };

function ProjectCard({ project: p, index: i }: { project: ProjectData; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div
        className="rounded-2xl p-6 transition-all duration-300 cursor-pointer scroll-animate"
        style={{ background: "white", border: "1px solid #f0f0f0", boxShadow: "0 4px 14px rgba(0,0,0,0.06)", animationDelay: `${i * 0.1}s` }}
        onClick={() => setOpen(true)}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 36px rgba(0,0,0,0.1)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 14px rgba(0,0,0,0.06)"; }}
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: `${p.color}15` }}>{p.icon}</div>
          <h3 className="font-bold text-base leading-tight" style={{ color: "#355070" }}>{p.title}</h3>
        </div>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "#777" }}>{p.desc}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {p.tags.map((t, j) => (
            <span key={j} className="text-xs font-semibold px-3 py-1 rounded-lg" style={{ background: `${p.color}12`, color: p.color, border: `1px solid ${p.color}25` }}>{t}</span>
          ))}
        </div>
        <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: p.color }}>
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>
          Klik untuk melihat detail project
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }} onClick={() => setOpen(false)}>
          <div className="rounded-3xl p-8 max-w-md w-full relative" style={{ background: "white", boxShadow: "0 32px 80px rgba(0,0,0,0.25)" }} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(false)} className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all" style={{ background: "rgba(0,0,0,0.06)", color: "#555" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e56b6f"; (e.currentTarget as HTMLElement).style.color = "white"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.06)"; (e.currentTarget as HTMLElement).style.color = "#555"; }}
            >✕</button>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4" style={{ background: `${p.color}15` }}>{p.icon}</div>
            <h3 className="font-black text-xl mb-3" style={{ color: "#355070" }}>{p.title}</h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "#666" }}>{p.detail}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t, j) => (
                <span key={j} className="text-xs font-bold px-3 py-1.5 rounded-lg" style={{ background: `${p.color}15`, color: p.color }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const skills = [
  { name: "Microsoft Office", desc: "Word, Excel, PowerPoint", level: "Intermediate", badge: "#355070", icon: "📄" },
  { name: "Administrative Support", desc: "Pekerjaan administrasi & operasional", level: "Intermediate", badge: "#6d597a", icon: "🗂️" },
  { name: "Data Processing", desc: "Pengolahan dan penyusunan data", level: "Intermediate", badge: "#e56b6f", icon: "📊" },
  { name: "Database (MySQL)", desc: "Pengelolaan data & query dasar", level: "Basic", badge: "#b07d55", icon: "🗄️" },
  { name: "HTML & CSS", desc: "Pembuatan tampilan website dasar", level: "Basic", badge: "#b07d55", icon: "🌐" },
];

const highlights = [
  { icon: "📚", title: "Pelatihan RPL", sub: "Pelatihan intensif 40 jam · pemrograman & web dev" },
  { icon: "🏛️", title: "PKL – Kemenko PMK RI", sub: "Pengalaman kerja di instansi pemerintah · 3 bulan" },
  { icon: "🏅", title: "Sertifikat Kompetensi BNSP", sub: "Kompetensi nasional · aplikasi perkantoran" },
  { icon: "📋", title: "PKL – PT Wisesa Consulting", sub: "IT Support · surat rekomendasi kerja" },
  { icon: "🎨", title: "Webinar UI/UX (Figma)", sub: "Pembuatan wireframe & desain antarmuka" },
];

const particles = [
  { top: "15%", left: "8%", size: 8, delay: "0s", color: "rgba(234,172,139,0.6)" },
  { top: "25%", left: "90%", size: 6, delay: "1s", color: "rgba(229,107,111,0.5)" },
  { top: "60%", left: "5%", size: 10, delay: "2s", color: "rgba(109,89,122,0.5)" },
  { top: "70%", left: "92%", size: 7, delay: "0.5s", color: "rgba(234,172,139,0.4)" },
  { top: "40%", left: "3%", size: 5, delay: "1.5s", color: "rgba(229,107,111,0.4)" },
  { top: "85%", left: "88%", size: 9, delay: "2.5s", color: "rgba(109,89,122,0.4)" },
];

export default function Home() {
  useScrollAnimation();
  useSkillBars();

  const [heroVisible, setHeroVisible] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const skillsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <main>
      {/* ══════════ HERO SECTION ══════════ */}
      <section
        className="relative overflow-hidden hero-pattern"
        style={{
          background: "linear-gradient(135deg, #6d597a 0%, #355070 60%, #2a3f5a 100%)",
          paddingTop: "120px",
          paddingBottom: "80px",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Animated blobs */}
        <div
          className="animate-blob-1 absolute rounded-full pointer-events-none"
          style={{ width: 500, height: 500, background: "rgba(234,172,139,0.12)", filter: "blur(100px)", top: "-120px", right: "-120px" }}
        />
        <div
          className="animate-blob-2 absolute rounded-full pointer-events-none"
          style={{ width: 400, height: 400, background: "rgba(229,107,111,0.10)", filter: "blur(80px)", bottom: "-100px", left: "-100px" }}
        />

        {/* Floating particles */}
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full pointer-events-none animate-bounce-float"
            style={{ top: p.top, left: p.left, width: p.size, height: p.size, background: p.color, animationDelay: p.delay, animationDuration: `${3 + i * 0.5}s` }}
          />
        ))}

        {/* Sparkles */}
        <div className="absolute" style={{ top: "30%", right: "15%", opacity: 0.6 }}>
          <span className="text-2xl" style={{ animation: "sparkle 4s ease-in-out infinite" }}>✦</span>
        </div>
        <div className="absolute" style={{ top: "60%", left: "12%", opacity: 0.5 }}>
          <span className="text-lg" style={{ animation: "sparkle 5s ease-in-out 2s infinite" }}>✦</span>
        </div>
        <div className="absolute" style={{ top: "20%", left: "20%", opacity: 0.4 }}>
          <span className="text-sm" style={{ animation: "sparkle 3s ease-in-out 1s infinite" }}>✦</span>
        </div>

        <div className="max-w-6xl mx-auto px-6 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div
              className="text-center md:text-left"
              style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateX(0)" : "translateX(-50px)", transition: "all 0.8s ease" }}
            >
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}>
                <div className="relative w-2 h-2">
                  <span className="animate-ping-dot absolute w-full h-full rounded-full" style={{ background: "#eaac8b", opacity: 0.75 }} />
                  <span className="relative block w-2 h-2 rounded-full" style={{ background: "#eaac8b" }} />
                </div>
                <span className="text-white text-xs font-semibold">Learning. Growing. Ready to Work.</span>
              </div>

              {/* Photo — mobile only, shown right after badge */}
              <div className="flex justify-center mb-6 md:hidden">
                <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>
                  {[0, 0.8].map((delay, i) => (
                    <div key={i} className="absolute inset-0 m-auto rounded-full" style={{ width: 185, height: 185, border: `2px solid rgba(${i===0?"234,172,139":"229,107,111"},${0.5-i*0.12})`, animation: `ring-pulse 2.5s ease-out ${delay}s infinite` }} />
                  ))}
                  <div className="animate-spin-slow rounded-full absolute inset-0 m-auto" style={{ width: 200, height: 200, border: "2px dashed rgba(234,172,139,0.3)" }} />
                  <div className="absolute inset-0 m-auto rounded-full" style={{ width: 170, height: 170, background: "rgba(234,172,139,0.18)", filter: "blur(30px)", animation: "pulse-glow 3s ease-in-out infinite" }} />
                  <img src={PHOTO_HERO} alt="Keyla Annaufa" className="relative rounded-full object-cover" style={{ width: 160, height: 160, border: "3px solid rgba(234,172,139,0.6)", boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }} onError={(e) => { (e.currentTarget as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Keyla+Annaufa&background=355070&color=fff&size=160"; }} />
                </div>
              </div>

              <h1 className="font-black mb-3 text-white leading-tight" style={{ fontSize: "clamp(40px, 7vw, 68px)", lineHeight: 1.05 }}>
                Keyla <span className="gradient-text">Annaufa</span>
              </h1>

              <div className="flex items-center gap-2 justify-center md:justify-start mb-5">
                <span style={{ color: "#eaac8b" }}>✨</span>
                <span className="font-bold text-lg" style={{ color: "#eaac8b" }}>Fresh Graduate | Siap Bekerja</span>
              </div>

              <p className="leading-relaxed text-base" style={{ color: "rgba(255,255,255,0.8)", maxWidth: "440px", marginBottom: "0.75rem" }}>
                Fresh graduate Rekayasa Perangkat Lunak dengan pengalaman di bidang IT Support, administrasi, dan pengembangan web dasar.
              </p>
              <p className="leading-relaxed text-sm mb-2" style={{ color: "rgba(255,255,255,0.65)", maxWidth: "440px", marginBottom: "1.5rem" }}>
                Memiliki minat dalam teknologi, pemecahan masalah, serta siap bekerja dan berkembang di lingkungan profesional.
              </p>
              <p className="text-xs italic mb-6" style={{ color: "rgba(234,172,139,0.8)" }}>
                "a quiet mind, ready to grow"
              </p>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <a
                  href="/files/cv-keyla.pdf?v=4"
                  download
                  className="btn-shine inline-flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm cursor-pointer transition-all duration-300"
                  style={{ background: "#e56b6f", color: "white", boxShadow: "0 6px 18px rgba(229,107,111,0.4)", textDecoration: "none" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#c9575a"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 28px rgba(229,107,111,0.5)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#e56b6f"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 18px rgba(229,107,111,0.4)"; }}
                >
                  📄 Download CV
                </a>
                <a
                  href="mailto:keylatiara15@gmail.com"
                  className="btn-shine inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm cursor-pointer transition-all duration-300"
                  style={{ background: "transparent", border: "1.5px solid rgba(255,255,255,0.4)", color: "white", textDecoration: "none" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >
                  ✉️ Contact Me
                </a>
              </div>
            </div>

            {/* Right — Photo (desktop only) */}
            <div
              className="hidden md:flex justify-center items-center"
              style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateX(0)" : "translateX(50px)", transition: "all 0.8s ease 0.2s" }}
            >
              {/* Fixed-size centered photo stage */}
              <div className="relative flex items-center justify-center" style={{ width: "clamp(260px, 72vw, 370px)", height: "clamp(260px, 72vw, 370px)" }}>

                {/* Pulse rings — centered via margin auto + absolute inset */}
                {[0, 0.8, 1.6].map((delay, i) => (
                  <div key={i} className="absolute inset-0 m-auto rounded-full" style={{ width: 290, height: 290, border: `2px solid rgba(${i===0?"234,172,139":i===1?"229,107,111":"109,89,122"},${0.5-i*0.12})`, animation: `ring-pulse 2.5s ease-out ${delay}s infinite` }} />
                ))}

                {/* Rotating dashed ring */}
                <div className="animate-spin-slow rounded-full absolute inset-0 m-auto" style={{ width: 316, height: 316, border: "2px dashed rgba(234,172,139,0.3)" }} />
                {/* Counter-rotate ring */}
                <div className="rounded-full absolute inset-0 m-auto" style={{ width: 346, height: 346, border: "1px solid rgba(234,172,139,0.1)", animation: "spin-slow 28s linear infinite reverse" }} />

                {/* Glow */}
                <div className="absolute inset-0 m-auto rounded-full" style={{ width: 270, height: 270, background: "rgba(234,172,139,0.18)", filter: "blur(40px)", animation: "pulse-glow 3s ease-in-out infinite" }} />

                {/* Orbiting dots — each centered and animated with orbit transform */}
                <div className="absolute inset-0 m-auto rounded-full" style={{ width: 10, height: 10, background: "#eaac8b", boxShadow: "0 0 14px #eaac8b", animation: "orbit 8s linear infinite", transformOrigin: "center" }} />
                <div className="absolute inset-0 m-auto rounded-full" style={{ width: 8, height: 8, background: "#e56b6f", boxShadow: "0 0 10px #e56b6f", animation: "orbit-reverse 11s linear infinite", transformOrigin: "center" }} />
                <div className="absolute inset-0 m-auto rounded-full" style={{ width: 7, height: 7, background: "#6d597a", boxShadow: "0 0 8px #6d597a", animation: "orbit 16s linear infinite", animationDelay: "-5s", transformOrigin: "center" }} />

                {/* Twinkle stars */}
                <div className="absolute animate-twinkle" style={{ top: 16, right: 36, fontSize: 16, color: "#eaac8b", animationDelay: "0s" }}>✦</div>
                <div className="absolute animate-twinkle" style={{ top: "52%", right: 10, fontSize: 11, color: "#e56b6f", animationDelay: "1.2s" }}>✦</div>
                <div className="absolute animate-twinkle" style={{ bottom: 24, left: 36, fontSize: 13, color: "#eaac8b", animationDelay: "0.6s" }}>★</div>
                <div className="absolute animate-twinkle" style={{ top: "32%", left: 12, fontSize: 10, color: "#6d597a", animationDelay: "2s" }}>✦</div>

                {/* Profile Photo — shimmer gradient border */}
                <div
                  className="relative rounded-full z-10"
                  style={{ padding: 4, background: "linear-gradient(135deg, #eaac8b, #e56b6f, #6d597a, #eaac8b)", backgroundSize: "300% 300%", animation: "shimmer-border 3s ease infinite", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}
                >
                  <img
                    src={PHOTO_HERO}
                    alt="Keyla Annaufa"
                    className="rounded-full object-cover block"
                    style={{ width: "clamp(180px, 50vw, 258px)", height: "clamp(180px, 50vw, 258px)", objectPosition: "center 35%" }}
                  />
                </div>

                {/* Floating chips — hidden on mobile */}
                <div className="absolute glass-card rounded-2xl px-3 py-2 hidden md:flex items-center gap-2 animate-float-chip-1 z-20" style={{ top: 18, right: -8, boxShadow: "0 8px 24px rgba(0,0,0,0.18)" }}>
                  <svg width="16" height="16" fill="#355070" viewBox="0 0 24 24"><path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" /></svg>
                  <span className="font-bold text-xs" style={{ color: "#355070" }}>Microsoft Office</span>
                </div>

                <div className="absolute glass-card rounded-2xl px-3 py-2 hidden md:flex items-center gap-2 animate-float-chip-2 z-20" style={{ left: -8, top: "44%", boxShadow: "0 8px 24px rgba(0,0,0,0.18)" }}>
                  <svg width="16" height="16" fill="#e56b6f" viewBox="0 0 24 24"><path d="M10,2H14A2,2 0 0,1 16,4V6H20A2,2 0 0,1 22,8V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V8A2,2 0 0,1 4,6H8V4A2,2 0 0,1 10,2M14,6V4H10V6H14Z" /></svg>
                  <span className="font-bold text-xs" style={{ color: "#e56b6f" }}>Admin</span>
                </div>

                <div className="absolute glass-card rounded-2xl px-3 py-2 hidden md:flex items-center gap-2 animate-float-chip-3 z-20" style={{ bottom: 18, right: 10, boxShadow: "0 8px 24px rgba(0,0,0,0.18)" }}>
                  <svg width="16" height="16" fill="#6d597a" viewBox="0 0 24 24"><path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.36 6 2s-2.13 2-6 2-6-1.36-6-2 2.13-2 6-2z" /></svg>
                  <span className="font-bold text-xs" style={{ color: "#6d597a" }}>Database</span>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 w-full" style={{ lineHeight: 0, zIndex: 10 }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", width: "100%", height: 80 }}>
            <path fill="#f8f7fb" d="M0,64L80,58C160,52,320,40,480,40C640,40,800,52,960,58C1120,64,1280,64,1360,64L1440,64V80H0Z" />
          </svg>
        </div>
      </section>

      {/* ══════════ ABOUT SECTION ══════════ */}
      <section style={{ background: "white", paddingTop: "100px", paddingBottom: "80px" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12 scroll-animate">
            <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full" style={{ color: "#e56b6f", background: "rgba(229,107,111,0.1)" }}>
              Profil
            </span>
            <h2 className="font-black mt-3 mb-2" style={{ color: "#355070", fontSize: "clamp(28px, 5vw, 42px)" }}>Tentang Saya</h2>
            <div className="mx-auto h-1 w-12 rounded-full" style={{ background: "#e56b6f" }} />
          </div>

          <div className="grid md:grid-cols-5 gap-10 items-start">
            <div className="md:col-span-2 text-center scroll-animate-left">
              <div className="relative inline-block">
                <img
                  src={PHOTO_ABOUT}
                  alt="Keyla Annaufa"
                  className="rounded-3xl object-cover mx-auto"
                  style={{ width: 220, height: 320, objectPosition: "center 60%", border: "4px solid #eaac8b", boxShadow: "0 16px 40px rgba(0,0,0,0.15)" }}
                />
                <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-2xl" style={{ background: "linear-gradient(135deg, #eaac8b, #e56b6f)", opacity: 0.3 }} />
              </div>

              <div className="flex flex-col gap-2 mt-5 items-center">
                {[
                  { icon: "🧕", text: "Keyla Annaufa" },
                  { icon: "📍", text: "Jakarta, 25 April 2007" },
                  { icon: "💻", text: "Rekayasa Perangkat Lunak" },
                ].map((item, i) => (
                  <span key={i} className="text-xs font-semibold px-4 py-2 rounded-full" style={{ background: "rgba(53,80,112,0.08)", color: "#355070", minWidth: 190 }}>
                    {item.icon} {item.text}
                  </span>
                ))}
              </div>

              {/* Info grid */}
              <div className="grid grid-cols-2 gap-2 mt-5 w-full">
                {[
                  { label: "Email", value: "keylatiara15@gmail.com", href: "mailto:keylatiara15@gmail.com" },
                  { label: "Phone", value: "+62 858-9451-7604", href: "tel:+6285894517604" },
                  { label: "Location", value: "Jakarta, Indonesia" },
                  { label: "Education", value: "SMK YP IPPI PETOJO" },
                ].map((info, i) => (
                  <div key={i} className="rounded-xl p-3 text-left" style={{ background: "rgba(53,80,112,0.05)", border: "1px solid rgba(53,80,112,0.1)" }}>
                    <p className="text-xs mb-0.5 uppercase tracking-widest font-semibold" style={{ color: "#aaa" }}>{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-xs font-bold block truncate" style={{ color: "#e56b6f", textDecoration: "none" }}>{info.value}</a>
                    ) : (
                      <p className="text-xs font-bold" style={{ color: "#355070" }}>{info.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 scroll-animate-right overflow-hidden">
              <p className="leading-relaxed mb-4" style={{ color: "#555" }}>
                Fresh graduate <strong style={{ color: "#355070" }}>Rekayasa Perangkat Lunak</strong> dengan pengalaman internship di bidang{" "}
                <strong style={{ color: "#355070" }}>IT Implementation</strong> dan <strong style={{ color: "#355070" }}>Application Support</strong>, serta pengalaman praktik kerja lapangan di instansi pemerintah pada bagian Tata Usaha (TU).
              </p>
              <p className="leading-relaxed mb-4" style={{ color: "#555" }}>
                Memiliki pengalaman dalam implementasi aplikasi, pengelolaan helpdesk system, remote support, testing aplikasi, monitoring SLA, pengolahan database SQL, serta administrasi dan rekap data tiket pengguna.
              </p>
              <p className="leading-relaxed mb-6" style={{ color: "#555" }}>
                Terbiasa berkoordinasi dengan user dan developer untuk memastikan sistem berjalan sesuai kebutuhan operasional. Mampu bekerja secara teliti, komunikatif, adaptif, dan bekerja sama dengan baik dalam tim.
              </p>

              {/* Service cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: "🖥️", title: "IT Implementation", desc: "Mendukung implementasi sistem dan aplikasi sesuai kebutuhan operasional perusahaan dan user.", color: "#355070" },
                  { icon: "🎯", title: "Application Support", desc: "Mengelola helpdesk system, remote support, monitoring SLA, serta support pengguna secara efektif.", color: "#6d597a" },
                  { icon: "📋", title: "Administration", desc: "Pengalaman administrasi data dan dokumen di lingkungan profesional instansi pemerintah.", color: "#e56b6f" },
                  { icon: "🔧", title: "Application Testing", desc: "Melakukan pengujian fitur aplikasi untuk memastikan sistem berjalan sesuai kebutuhan operasional.", color: "#b07d55" },
                ].map((s, i) => (
                  <div key={i} className="rounded-2xl p-4 transition-all duration-300" style={{ background: "white", border: "1px solid #f0f0f0", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 28px rgba(0,0,0,0.1)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 12px rgba(0,0,0,0.05)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: `${s.color}15` }}>{s.icon}</div>
                      <p className="font-bold text-sm" style={{ color: s.color }}>{s.title}</p>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "#888" }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ SKILL DASAR SECTION ══════════ */}
      <section style={{ background: "#f8f7fb", paddingTop: "80px", paddingBottom: "80px" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12 scroll-animate">
            <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full" style={{ color: "#e56b6f", background: "rgba(229,107,111,0.1)" }}>
              Kemampuan
            </span>
            <h2 className="font-black mt-3 mb-2" style={{ color: "#355070", fontSize: "clamp(26px, 4vw, 38px)" }}>Skill Dasar</h2>
            <div className="mx-auto h-1 w-12 rounded-full" style={{ background: "#e56b6f" }} />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Technical Skills */}
            <div className="rounded-2xl p-6 scroll-animate-left" style={{ background: "white", border: "1px solid #f0f0f0", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "rgba(53,80,112,0.1)" }}>🔧</div>
                <h3 className="font-bold text-lg" style={{ color: "#355070" }}>Technical Skills</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: "Helpdesk System", icon: "🖥️", color: "#355070" },
                  { name: "Remote Support", icon: "📡", color: "#6d597a" },
                  { name: "Application Testing", icon: "✏️", color: "#b07d55" },
                  { name: "Monitoring SLA", icon: "📊", color: "#355070" },
                  { name: "SQL Database", icon: "🗄️", color: "#6d597a" },
                  { name: "Microsoft Office", icon: "📄", color: "#355070" },
                  { name: "Data Processing", icon: "⚙️", color: "#e56b6f" },
                  { name: "Administrative Support", icon: "📋", color: "#6d597a" },
                  { name: "HTML & CSS Basic", icon: "🌐", color: "#b07d55" },
                  { name: "UI/UX Basic (Figma)", icon: "🎨", color: "#e56b6f" },
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-2.5 rounded-xl transition-all duration-200" style={{ background: `${s.color}10`, border: `1px solid ${s.color}25` }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = `${s.color}20`; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = `${s.color}10`; }}
                  >
                    <span className="text-base">{s.icon}</span>
                    <span className="text-xs font-semibold" style={{ color: s.color }}>{s.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills + Tools */}
            <div className="flex flex-col gap-6">
              {/* Soft Skills */}
              <div className="rounded-2xl p-6 scroll-animate-right" style={{ background: "white", border: "1px solid #f0f0f0", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "rgba(229,107,111,0.1)" }}>💛</div>
                  <h3 className="font-bold text-lg" style={{ color: "#355070" }}>Soft Skills</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Communication", "Teamwork", "Problem Solving", "Adaptability", "Attention to Detail", "Time Management"].map((s, i) => (
                    <span key={i} className="px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-default"
                      style={{ background: "rgba(53,80,112,0.08)", color: "#355070", border: "1px solid rgba(53,80,112,0.15)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e56b6f"; (e.currentTarget as HTMLElement).style.color = "white"; (e.currentTarget as HTMLElement).style.borderColor = "#e56b6f"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(53,80,112,0.08)"; (e.currentTarget as HTMLElement).style.color = "#355070"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(53,80,112,0.15)"; }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tools & Technologies */}
              <div className="rounded-2xl p-6 scroll-animate-right" style={{ background: "white", border: "1px solid #f0f0f0", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "rgba(176,125,85,0.1)" }}>🛠️</div>
                  <h3 className="font-bold text-lg" style={{ color: "#355070" }}>Tools & Technologies</h3>
                </div>
                <div className="grid grid-cols-2 gap-y-2 gap-x-6">
                  {["Microsoft Office", "SQL Database", "Figma", "HTML & CSS", "Helpdesk App", "Remote Desktop"].map((t, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: i % 2 === 0 ? "#355070" : "#e56b6f" }} />
                      <span className="text-sm" style={{ color: "#555" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ HIGHLIGHTS SECTION ══════════ */}
      <section style={{ background: "#f8f7fb", paddingTop: "80px", paddingBottom: "80px" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10 scroll-animate">
            <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full" style={{ color: "#355070", background: "rgba(53,80,112,0.08)" }}>
              Pencapaian
            </span>
            <h2 className="font-black mt-3 mb-2" style={{ color: "#355070", fontSize: "clamp(26px, 4vw, 38px)" }}>Pengalaman & Sertifikat</h2>
            <div className="mx-auto h-1 w-12 rounded-full" style={{ background: "#355070" }} />
            <p className="text-xs mt-3" style={{ color: "#aaa" }}>(Geser ke samping untuk melihat lainnya →)</p>
          </div>

          <div className="relative scroll-animate">
            {/* Left arrow */}
            <button
              onClick={() => scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" })}
              aria-label="Geser ke kiri"
              className="absolute left-0 top-1/2 z-10 hidden md:flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300"
              style={{ transform: "translate(-50%, -50%)", background: "white", color: "#355070", border: "1px solid #e8e8e8", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", cursor: "pointer" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e56b6f"; (e.currentTarget as HTMLElement).style.color = "white"; (e.currentTarget as HTMLElement).style.transform = "translate(-50%, -50%) scale(1.1)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "white"; (e.currentTarget as HTMLElement).style.color = "#355070"; (e.currentTarget as HTMLElement).style.transform = "translate(-50%, -50%) scale(1)"; }}
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z" /></svg>
            </button>

            {/* Right arrow */}
            <button
              onClick={() => scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" })}
              aria-label="Geser ke kanan"
              className="absolute right-0 top-1/2 z-10 hidden md:flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300"
              style={{ transform: "translate(50%, -50%)", background: "white", color: "#355070", border: "1px solid #e8e8e8", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", cursor: "pointer" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#e56b6f"; (e.currentTarget as HTMLElement).style.color = "white"; (e.currentTarget as HTMLElement).style.transform = "translate(50%, -50%) scale(1.1)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "white"; (e.currentTarget as HTMLElement).style.color = "#355070"; (e.currentTarget as HTMLElement).style.transform = "translate(50%, -50%) scale(1)"; }}
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" /></svg>
            </button>

            <div ref={scrollRef} className="scroll-container">
              {highlights.map((item, i) => (
                <div key={i} className="flex-shrink-0" style={{ width: 260, scrollSnapAlign: "center" }}>
                  <div
                    className="bg-white rounded-2xl p-6 text-center h-full transition-all duration-300"
                    style={{ border: "1px solid #f0f0f0", boxShadow: "0 4px 14px rgba(0,0,0,0.06)", cursor: "default" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-8px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 32px rgba(0,0,0,0.12)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 14px rgba(0,0,0,0.06)"; }}
                  >
                    <div className="text-4xl mb-3 animate-icon-float" style={{ animationDelay: `${i * 0.4}s` }}>{item.icon}</div>
                    <p className="font-bold text-sm mb-1" style={{ color: "#355070" }}>{item.title}</p>
                    <p className="text-xs" style={{ color: "#aaa" }}>{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-6 scroll-animate">
            <Link href="/pencapaian">
              <span
                className="btn-shine inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm cursor-pointer transition-all duration-300"
                style={{ background: "#e56b6f", color: "white", boxShadow: "0 6px 18px rgba(229,107,111,0.4)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#c9575a"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#e56b6f"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
              >
                Lihat Semua Pencapaian →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ PROJECTS SECTION ══════════ */}
      <section style={{ background: "white", paddingTop: "80px", paddingBottom: "80px" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12 scroll-animate">
            <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full" style={{ color: "#355070", background: "rgba(53,80,112,0.08)" }}>
              Highlights
            </span>
            <h2 className="font-black mt-3 mb-2" style={{ color: "#355070", fontSize: "clamp(26px, 4vw, 38px)" }}>💼 Work Experience</h2>
            <div className="mx-auto h-1 w-12 rounded-full" style={{ background: "#355070" }} />
            <p className="text-sm mt-3" style={{ color: "#aaa" }}>Klik setiap kartu untuk melihat detail pengalaman dan tanggung jawab pekerjaan.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                icon: "🎫", color: "#355070",
                title: "Helpdesk Ticket Management & Application Support",
                desc: "Menangani tiket keluhan pengguna terkait aplikasi DCT EHR melalui sistem helpdesk, memastikan setiap tiket diselesaikan sesuai SLA yang ditetapkan.",
                tags: ["Helpdesk", "SLA", "Support", "Ticketing"],
                detail: "Menangani dan menyelesaikan tiket keluhan pengguna terkait aplikasi DCT maupun DCT web melalui sistem helpdesk. Melakukan analisis masalah, identifikasi akar penyebab, serta memberikan solusi dan tindak lanjut yang sesuai. Memastikan setiap tiket diselesaikan sesuai SLA yang ditetapkan, serta menyusun laporan monitoring dan rekapitulasi tiket secara berkala.",
              },
              {
                icon: "✏️", color: "#6d597a",
                title: "Application Testing",
                desc: "Melakukan pengujian fitur aplikasi untuk memastikan sistem berjalan sesuai user dan operasional perusahaan.",
                tags: ["Testing", "QA", "Documentation"],
                detail: "Melakukan functional testing pada fitur-fitur aplikasi, mendokumentasikan hasil pengujian, serta melaporkan bug dan kendala kepada tim developer untuk perbaikan.",
              },
              {
                icon: "📊", color: "#e56b6f",
                title: "Digital Helpdesk Reporting",
                desc: "Digitalisasi pengelolaan tiket Helpdesk dari rekap Excel ke sistem berbasis web, lengkap dengan validasi data dan analisis SLA.",
                tags: ["Excel", "Data", "Reporting"],
                detail: "Berperan dalam proses digitalisasi pengelolaan tiket Helpdesk dari metode rekap berbasis Microsoft Excel ke sistem Helpdesk berbasis web. Melakukan import dan validasi data tiket, serta analisis jumlah tiket, kategori permasalahan, status penyelesaian, dan kepatuhan SLA untuk mendukung kebutuhan pelaporan manajemen dan evaluasi layanan.",
              },
              {
                icon: "🗄️", color: "#b07d55",
                title: "SQL Database Support",
                desc: "Analisis dan validasi data menggunakan query SQL untuk mendukung troubleshooting dan penyelesaian kendala aplikasi.",
                tags: ["SQL", "Database", "Query"],
                detail: "Melakukan analisis dan validasi data menggunakan query SQL untuk mendukung troubleshooting dan penyelesaian kendala aplikasi. Menyusun query SELECT, UPDATE, dan DELETE berdasarkan kebutuhan perbaikan data, serta berkoordinasi dengan tim developer dalam proses verifikasi, backup, dan eksekusi perubahan pada database produksi.",
              },
            ].map((p, i) => (
              <ProjectCard key={i} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT SECTION ══════════ */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #355070, #6d597a)", paddingTop: "80px", paddingBottom: "80px" }}>
        <div className="absolute rounded-full pointer-events-none animate-blob-1" style={{ width: 400, height: 400, background: "rgba(234,172,139,0.1)", filter: "blur(80px)", top: -100, right: -100 }} />
        <div className="absolute rounded-full pointer-events-none animate-blob-2" style={{ width: 300, height: 300, background: "rgba(229,107,111,0.08)", filter: "blur(60px)", bottom: -80, left: -80 }} />

        <div className="max-w-5xl mx-auto px-6 relative">
          <div className="text-center mb-12 scroll-animate">
            <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full" style={{ color: "#eaac8b", background: "rgba(234,172,139,0.15)" }}>
              Contact
            </span>
            <h2 className="font-black mt-3 mb-3 text-white" style={{ fontSize: "clamp(26px, 4vw, 38px)" }}>Hubungi Saya</h2>
            <div className="mx-auto h-1 w-12 rounded-full" style={{ background: "#eaac8b" }} />
            <p className="text-sm mt-4 mx-auto" style={{ color: "rgba(255,255,255,0.7)", maxWidth: 480 }}>
              Tertarik untuk bekerja sama atau ingin tahu lebih banyak? Jangan ragu untuk menghubungi saya.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 scroll-animate">
            {[
              { label: "EMAIL", value: "keylatiara15@gmail.com", icon: "✉️", href: "mailto:keylatiara15@gmail.com" },
              { label: "WHATSAPP", value: "+62 858-9451-7604", icon: "💬", href: "https://wa.me/6285894517604" },
              { label: "LINKEDIN", value: "keyla-annaufa", icon: "💼", href: "https://www.linkedin.com/in/keyla-annaufa-8a5300346" },
              { label: "INSTAGRAM", value: "@keylaannf", icon: "📸", href: "https://www.instagram.com/keylaannf?igsh=amI5enQ0a202b3Nm" },
            ].map((c, i) => (
              <a
                key={i}
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center p-5 rounded-2xl transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", textDecoration: "none" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.18)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(234,172,139,0.5)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.15)"; }}
              >
                <div className="text-3xl mb-3">{c.icon}</div>
                <p className="text-xs font-bold tracking-widest mb-1" style={{ color: "#eaac8b" }}>{c.label}</p>
                <p className="text-sm font-semibold text-white break-all">{c.value}</p>
              </a>
            ))}
          </div>

          <div className="max-w-xs mx-auto scroll-animate">
            <a
              href="https://wa.me/6285894517604"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-base transition-all duration-300"
              style={{ background: "#e56b6f", color: "white", textDecoration: "none", boxShadow: "0 8px 24px rgba(229,107,111,0.4)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#c9575a"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 14px 32px rgba(229,107,111,0.5)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#e56b6f"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(229,107,111,0.4)"; }}
            >
              💬 Contact Me
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
