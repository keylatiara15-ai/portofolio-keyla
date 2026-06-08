import { Link } from "wouter";

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex items-center justify-center"
      style={{ background: "#f8f7fb" }}
    >
      <div className="text-center px-6">
        <div className="text-8xl mb-4" style={{ animation: "bounce-float 3s ease-in-out infinite" }}>🔍</div>
        <h1 className="font-black text-5xl mb-3" style={{ color: "#355070" }}>404</h1>
        <p className="font-semibold text-lg mb-2" style={{ color: "#666" }}>Halaman Tidak Ditemukan</p>
        <p className="text-sm mb-8" style={{ color: "#aaa" }}>
          Sepertinya halaman ini belum ada atau sudah dipindah.
        </p>
        <Link href="/">
          <span
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white cursor-pointer transition-all duration-300"
            style={{ background: "#355070", boxShadow: "0 6px 18px rgba(53,80,112,0.4)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 28px rgba(53,80,112,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 18px rgba(53,80,112,0.4)";
            }}
          >
            🏠 Kembali ke Beranda
          </span>
        </Link>
      </div>
    </main>
  );
}
