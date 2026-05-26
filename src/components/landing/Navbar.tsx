"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Fitur", href: "#fitur" },
  { label: "Paket", href: "#paket" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-4 inset-x-0 z-50 flex justify-center px-4"
      >
        <div
          className={cn(
            "w-full max-w-5xl flex items-center justify-between px-5 py-3 rounded-2xl transition-all duration-500",
            scrolled
              ? "bg-[rgba(6,7,15,0.8)] backdrop-blur-2xl border border-white/8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              : "bg-[rgba(6,7,15,0.4)] backdrop-blur-xl border border-white/5"
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7C6FED] to-[#22D3EE] flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1L13 7L7 13L1 7L7 1Z" fill="white" fillOpacity="0.9" />
              </svg>
            </div>
            <span className="font-bold text-white text-base tracking-tight">
              SICAKRA
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="px-4 py-2 text-sm text-[#6B7280] hover:text-white rounded-xl hover:bg-white/4 transition-all duration-200 font-medium">
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#daftar" className="btn-primary px-5 py-2 text-sm font-semibold relative z-10">
              Mulai Berlangganan
            </a>
          </div>

          {/* Mobile */}
          <button className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 left-4 right-4 z-40 rounded-2xl overflow-hidden glass-card border-white/8 p-5"
          >
            <div className="flex flex-col gap-1 mb-4">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href}
                  className="px-4 py-2.5 text-sm text-[#6B7280] hover:text-white hover:bg-white/4 rounded-xl transition-all"
                  onClick={() => setMobileOpen(false)}>
                  {link.label}
                </a>
              ))}
            </div>
            <div className="border-t border-white/5 pt-4 flex flex-col gap-2">
              <button className="btn-ghost w-full py-2.5 text-sm font-semibold">Login</button>
              <a href="#daftar" className="btn-primary w-full py-2.5 text-sm font-semibold text-center relative z-10"
                onClick={() => setMobileOpen(false)}>
                Mulai Berlangganan
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
