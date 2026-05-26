"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { MousePointerClick, ClipboardList, MapPin, Wrench, Wifi } from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    title: "Pilih Paket",
    description: "Pilih paket internet yang sesuai kebutuhan dan anggaran Anda dari berbagai pilihan kami.",
    color: "#F5A623",
  },
  {
    icon: ClipboardList,
    title: "Isi Data",
    description: "Lengkapi formulir pendaftaran dengan data diri dan alamat pemasangan yang akurat.",
    color: "#60A5FA",
  },
  {
    icon: MapPin,
    title: "Survey Lokasi",
    description: "Tim kami akan menghubungi dan melakukan survey lokasi untuk memastikan ketersediaan jaringan.",
    color: "#A78BFA",
  },
  {
    icon: Wrench,
    title: "Instalasi",
    description: "Teknisi profesional kami akan datang dan memasang perangkat dalam waktu kurang dari 24 jam.",
    color: "#34D399",
  },
  {
    icon: Wifi,
    title: "Internet Aktif!",
    description: "Selamat! Koneksi internet Anda sudah aktif dan siap digunakan. Enjoy browsing!",
    color: "#F472B6",
  },
];

export default function CaraDaftarSection() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="cara-daftar" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-[rgba(167,139,250,0.05)] top-1/2 -translate-y-1/2 -left-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.06)] text-sm text-[#F5A623] font-semibold mb-4">
            Mudah & Cepat
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Cara <span className="text-gold-gradient">Berlangganan</span>
          </h2>
          <p className="text-[#94A3B8] text-lg">
            Mulai internet cepat hanya dengan 5 langkah mudah.
          </p>
        </motion.div>

        {/* Steps - Desktop horizontal, Mobile vertical */}
        <div className="hidden lg:flex items-start gap-0">
          {steps.map(({ icon: Icon, title, description, color }, i) => (
            <div key={title} className="flex-1 relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                  className="absolute top-6 left-[calc(50%+24px)] right-0 h-px origin-left"
                  style={{
                    background: `linear-gradient(to right, ${color}50, ${steps[i + 1].color}50)`,
                  }}
                />
              )}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12 }}
                className="flex flex-col items-center text-center px-4"
              >
                {/* Step number + icon */}
                <div className="relative mb-5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `${color}18`,
                      border: `1px solid ${color}35`,
                      boxShadow: `0 0 20px ${color}20`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <span
                    className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-[#050816]"
                    style={{ background: `linear-gradient(135deg, ${color}, ${color}bb)` }}
                  >
                    {i + 1}
                  </span>
                </div>

                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{description}</p>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Mobile: vertical timeline */}
        <div className="flex lg:hidden flex-col gap-0">
          {steps.map(({ icon: Icon, title, description, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="flex gap-5 pb-8 last:pb-0 relative"
            >
              {/* Vertical line */}
              {i < steps.length - 1 && (
                <div
                  className="absolute left-5 top-12 bottom-0 w-px"
                  style={{ background: `linear-gradient(to bottom, ${color}40, transparent)` }}
                />
              )}

              {/* Icon */}
              <div className="shrink-0">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center relative"
                  style={{ background: `${color}18`, border: `1px solid ${color}35` }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                  <span
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-[#050816]"
                    style={{ background: color }}
                  >
                    {i + 1}
                  </span>
                </div>
              </div>

              <div className="pt-1.5">
                <h3 className="text-white font-bold mb-1">{title}</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
