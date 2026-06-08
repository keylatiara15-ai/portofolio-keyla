import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/cv", label: "CV" },
    { href: "/pencapaian", label: "Pencapaian" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(53, 80, 112, 0.97)"
          : "rgba(53, 80, 112, 1)",
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.2)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transform: mounted ? "translateY(0)" : "translateY(-100%)",
        opacity: mounted ? 1 : 0,
        transition: "all 0.4s ease",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <span
              className="font-black text-xl text-white cursor-pointer select-none"
              style={{
                background: "linear-gradient(135deg, #eaac8b, #e56b6f)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Keylaannf
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = location === link.href;
              return (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="relative px-4 py-2 font-semibold text-sm cursor-pointer rounded-lg transition-all duration-300"
                      style={{
                        color: isActive ? "#eaac8b" : "rgba(255,255,255,0.8)",
                        background: isActive
                          ? "rgba(234,172,139,0.15)"
                          : "transparent",
                        display: "block",
                      }}
                    >
                      {link.label}
                      {isActive && (
                        <span
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                          style={{ background: "#eaac8b" }}
                        />
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2 rounded-lg transition-all duration-200"
            style={{ background: "rgba(255,255,255,0.1)" }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className="block h-0.5 bg-white rounded transition-all duration-300"
                style={{
                  transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
                }}
              />
              <span
                className="block h-0.5 bg-white rounded transition-all duration-300"
                style={{ opacity: menuOpen ? 0 : 1 }}
              />
              <span
                className="block h-0.5 bg-white rounded transition-all duration-300"
                style={{
                  transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
                }}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20">
            {navLinks.map((link, i) => {
              const isActive = location === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <span
                    className="block py-3 px-4 font-semibold text-sm rounded-lg mt-2 transition-all duration-200 cursor-pointer"
                    style={{
                      color: isActive ? "#eaac8b" : "rgba(255,255,255,0.85)",
                      background: isActive ? "rgba(234,172,139,0.15)" : "transparent",
                      animationDelay: `${i * 0.1}s`,
                    }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
