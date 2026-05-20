"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import AuthModal from "@/components/ui/AuthModal";

interface NavbarProps {
  transparent?: boolean;
}

export default function Navbar({ transparent = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  const isOpaque = !transparent || scrolled;

  const navLinks = [
    { href: "/rooms", label: "Phòng & Suite" },
    { href: "/dining", label: "Ẩm Thực" },
    { href: "/spa-wellness", label: "Spa" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isOpaque
            ? "bg-slate-900/96 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="text-xl font-semibold tracking-[0.2em] uppercase text-white">
              BOMA<span className="text-amber-400 ml-1">Resort</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/80 hover:text-amber-300 uppercase tracking-widest text-xs font-medium transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}

              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 text-white/80 hover:text-amber-300 transition-colors"
                    aria-label="Tài khoản"
                  >
                    <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-slate-900 font-bold text-xs">
                      {(user.displayName?.[0] || user.email[0]).toUpperCase()}
                    </div>
                    <span className="text-xs uppercase tracking-widest max-w-[100px] truncate">
                      {user.displayName || user.email}
                    </span>
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 bg-slate-800 border border-slate-700 shadow-xl w-44 rounded-sm overflow-hidden">
                      <Link
                        href="/account"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-3 text-white/80 hover:bg-slate-700 hover:text-amber-300 text-xs uppercase tracking-widest transition-colors"
                      >
                        Tài khoản
                      </Link>
                      <button
                        onClick={() => { signOut(); setUserMenuOpen(false); }}
                        className="w-full text-left px-4 py-3 text-white/80 hover:bg-slate-700 hover:text-red-400 text-xs uppercase tracking-widest transition-colors"
                      >
                        Đăng xuất
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setAuthOpen(true)}
                  className="text-white/80 hover:text-amber-300 uppercase tracking-widest text-xs font-medium transition-colors duration-200"
                >
                  Đăng nhập
                </button>
              )}

              <Link
                href="/booking"
                className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold uppercase tracking-widest text-xs px-6 py-2.5 transition-all duration-200 hover:shadow-[0_4px_20px_rgba(245,158,11,0.4)]"
              >
                Đặt Phòng
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white p-2 focus:outline-none"
              aria-label="Mở menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
              <span className={`block w-6 h-0.5 bg-current mt-1.5 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-current mt-1.5 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden overflow-hidden transition-all duration-400 ${menuOpen ? "max-h-80 pb-6" : "max-h-0"}`}>
            <div className="flex flex-col gap-5 pt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/80 hover:text-amber-300 uppercase tracking-widest text-xs font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              {user ? (
                <>
                  <Link href="/account" onClick={() => setMenuOpen(false)} className="text-white/80 hover:text-amber-300 uppercase tracking-widest text-xs">
                    Tài khoản ({user.displayName})
                  </Link>
                  <button onClick={() => { signOut(); setMenuOpen(false); }} className="self-start text-red-400 uppercase tracking-widest text-xs">
                    Đăng xuất
                  </button>
                </>
              ) : (
                <button onClick={() => { setAuthOpen(true); setMenuOpen(false); }} className="self-start text-white/80 hover:text-amber-300 uppercase tracking-widest text-xs">
                  Đăng nhập / Đăng ký
                </button>
              )}
              <Link
                href="/booking"
                onClick={() => setMenuOpen(false)}
                className="self-start bg-amber-500 text-slate-900 font-bold uppercase tracking-widest text-xs px-6 py-2.5"
              >
                Đặt Phòng
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
