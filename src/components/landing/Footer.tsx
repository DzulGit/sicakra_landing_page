import Link from "next/link";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

const links = {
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
    <footer className="relative pt-16 pb-8 border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F1E]/80 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 w-fit">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7C6FED] to-[#22D3EE] flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 1L11 6L6 11L1 6L6 1Z" fill="white" fillOpacity="0.9"/>
                </svg>
              </div>
              <span className="font-bold text-white tracking-tight">SICAKRA</span>
            </Link>
            <p className="text-[#6B7280] text-xs leading-relaxed mb-5 max-w-[200px]">
              Infrastruktur internet modern untuk Kalimantan. Cepat, stabil, transparan.
            </p>
            <div className="flex gap-2">
              {[{ icon: Instagram, href: "#" }, { icon: Facebook, href: "#" }, { icon: MessageCircle, href: "https://wa.me/6281234567890" }].map(({ icon: Icon, href }, i) => (
                <a key={i} href={href} target={href !== "#" ? "_blank" : undefined} rel="noopener noreferrer"
                  className="w-7 h-7 rounded-lg bg-white/4 hover:bg-[rgba(124,111,237,0.12)] border border-white/6 flex items-center justify-center transition-colors duration-200">
                  <Icon className="w-3 h-3 text-[#6B7280]" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([cat, ls]) => (
            <div key={cat}>
              <p className="text-white font-semibold text-xs mb-4 uppercase tracking-wider">{cat}</p>
              <ul className="space-y-2.5">
                {ls.map(l => (
                  <li key={l.label}>
                    <a href={l.href} className="text-[#6B7280] text-xs hover:text-white transition-colors duration-200">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-white font-semibold text-xs mb-4 uppercase tracking-wider">Kontak</p>
            <ul className="space-y-2.5 text-[#6B7280] text-xs">
              <li>+62 812-3456-7890</li>
              <li>support@sicakra.id</li>
              <li className="leading-relaxed">Jl. Ahmad Yani No. 123,<br />Balikpapan, Kaltim</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#6B7280] text-xs">© {new Date().getFullYear()} SICAKRA. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-[#6B7280]">Semua sistem berjalan normal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
