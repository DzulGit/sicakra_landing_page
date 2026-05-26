"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { MousePointerClick, ClipboardList, MapPin, Wrench, Wifi } from "lucide-react";

const steps = [
  { icon: MousePointerClick, title: "Pilih Paket", desc: "Pilih paket internet yang sesuai kebutuhan dan anggaran Anda.", color: "#7C6FED" },
  { icon: ClipboardList, title: "Isi Data", desc: "Lengkapi formulir pendaftaran dengan data diri dan alamat pemasangan.", color: "#A78BFA" },
  { icon: MapPin, title: "Survey Lokasi", desc: "Tim kami akan menghubungi dan melakukan survey ketersediaan jaringan.", color: "#22D3EE" },
  { icon: Wrench, title: "Instalasi", desc: "Teknisi profesional datang dan pasang perangkat dalam 24 jam.", color: "#34D399" },
  { icon: Wifi, title: "Internet Aktif!", desc: "Selamat! Koneksi internet Anda sudah aktif dan siap digunakan.", color: "#60A5FA" },
];

export default function CaraDaftarSection() {
  const { ref, isInView } = useInView(0.05);
  return (
    <section id="cara-daftar" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-[400px] h-[400px] bg-[rgba(124,111,237,0.06)] top-1/2 -translate-y-1/2 -left-60" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-16 max-w-2xl mx-auto">
          <span className="badge-purple mb-5 mx-auto">Mudah & Cepat</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight mt-4">
            Cara <span className="text-brand-gradient">Berlangganan</span>
          </h2>
          <p className="text-[#6B7280] text-lg">Mulai internet cepat hanya dengan 5 langkah mudah.</p>
        </motion.div>

        {/* Desktop */}
        <div className="hidden lg:flex items-start gap-0">
          {steps.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={title} className="flex-1 relative">
              {i < steps.length - 1 && (
                <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                  className="absolute top-5 left-[calc(50%+22px)] right-0 h-px origin-left"
                  style={{ background: `linear-gradient(to right, ${color}40, ${steps[i+1].color}40)` }} />
              )}
              <motion.div initial={{ opacity: 0, y: 28 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }} className="flex flex-col items-center text-center px-4">
                <div className="relative mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}12`, border: `1px solid ${color}25`, boxShadow: `0 0 20px ${color}15` }}>
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
                    style={{ background: color }}>
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-white font-bold text-sm mb-1.5">{title}</h3>
                <p className="text-[#6B7280] text-xs leading-relaxed">{desc}</p>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="flex lg:hidden flex-col gap-0">
          {steps.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div key={title} initial={{ opacity: 0, x: -24 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.08 }} className="flex gap-4 pb-7 last:pb-0 relative">
              {i < steps.length - 1 && (
                <div className="absolute left-4 top-10 bottom-0 w-px"
                  style={{ background: `linear-gradient(to bottom, ${color}35, transparent)` }} />
              )}
              <div className="shrink-0">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center relative"
                  style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                  <Icon className="w-3.5 h-3.5" style={{ color }} />
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold text-white"
                    style={{ background: color }}>{i + 1}</span>
                </div>
              </div>
              <div className="pt-1">
                <h3 className="text-white font-bold text-sm mb-1">{title}</h3>
                <p className="text-[#6B7280] text-xs leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
