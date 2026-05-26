import Link from "next/link";
import { Zap, Instagram, Facebook, MessageCircle } from "lucide-react";

const footerLinks = {
  Layanan: [
    { label: "Paket Internet", href: "#paket" },
    { label: "Cara Daftar", href: "#cara-daftar" },
    { label: "Cek Tagihan", href: "#" },
    { label: "Status Jaringan", href: "#" },
  ],
  Informasi: [
    { label: "Tentang Kami", href: "#" },
    { label: "FAQ", href: "#faq" },
    { label: "Syarat & Ketentuan", href: "#" },
    { label: "Kebijakan Privasi", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
              <div className="w-8 h-8 rounded-xl bg-gold-gradient flex items-center justify-center">
                <Zap className="w-4 h-4 text-[#050816]" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-white text-lg tracking-tight">
                SIC<span className="text-gold-gradient">AKRA</span>
              </span>
            </Link>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-5 max-w-[220px]">
              Infrastruktur internet modern untuk Kalimantan. Cepat, stabil, transparan.
            </p>
            <div className="flex items-center gap-2">
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[rgba(245,166,35,0.1)] border border-white/8 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#94A3B8]" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[rgba(245,166,35,0.1)] border border-white/8 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-3.5 h-3.5 text-[#94A3B8]" />
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[rgba(34,197,94,0.1)] border border-white/8 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#94A3B8]" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-white font-semibold text-sm mb-4">{category}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#94A3B8] text-sm hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Kontak</p>
            <ul className="space-y-2.5 text-[#94A3B8] text-sm">
              <li>+62 812-3456-7890</li>
              <li>support@sicakra.id</li>
              <li className="leading-relaxed">
                Jl. Ahmad Yani No. 123,<br />
                Balikpapan, Kaltim
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#94A3B8] text-sm">
            © {new Date().getFullYear()} SICAKRA. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-[#94A3B8]">Semua sistem berjalan normal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
