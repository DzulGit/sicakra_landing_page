"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Wifi, Infinity, Zap, DollarSign, MapPin, Wrench } from "lucide-react";

const features = [
  {
    icon: Wifi,
    title: "Koneksi Stabil",
    description: "Jaringan fiber optik premium dengan stabilitas tinggi untuk aktivitas harian tanpa gangguan.",
    color: "#F5A623",
    glow: "rgba(245,166,35,0.15)",
  },
  {
    icon: Infinity,
    title: "Unlimited Access",
    description: "Bebas internetan tanpa batas FUP. Streaming, gaming, dan kerja tanpa khawatir kuota habis.",
    color: "#22C55E",
    glow: "rgba(34,197,94,0.12)",
  },
  {
    icon: Zap,
    title: "Support Responsif",
    description: "Tim support siap 24/7 via WhatsApp. Masalah apapun diselesaikan dalam hitungan menit.",
    color: "#60A5FA",
    glow: "rgba(96,165,250,0.12)",
  },
  {
    icon: DollarSign,
    title: "Harga Transparan",
    description: "Tidak ada biaya tersembunyi. Harga yang tertera adalah yang kamu bayar, periode.",
    color: "#A78BFA",
    glow: "rgba(167,139,250,0.12)",
  },
  {
    icon: MapPin,
    title: "Jangkauan Luas",
    description: "Infrastruktur yang terus berkembang menjangkau lebih banyak area di Kalimantan.",
    color: "#F472B6",
    glow: "rgba(244,114,182,0.12)",
  },
  {
    icon: Wrench,
    title: "Instalasi Mudah",
    description: "Teknisi berpengalaman siap datang dan pasang kurang dari 24 jam setelah pendaftaran.",
    color: "#34D399",
    glow: "rgba(52,211,153,0.12)",
  },
];

export default function FeaturesSection() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="fitur" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background orb */}
      <div className="glow-orb w-[600px] h-[600px] bg-[rgba(245,166,35,0.05)] top-1/2 -translate-y-1/2 -right-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.06)] text-sm text-[#F5A623] font-semibold mb-4">
            Kenapa SICAKRA?
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Kenapa SICAKRA{" "}
            <span className="text-gold-gradient">Berbeda?</span>
          </h2>
          <p className="text-[#94A3B8] text-lg leading-relaxed">
            Kami membangun pengalaman internet yang modern, stabil, dan
            transparan untuk kebutuhan harian Anda.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, description, color, glow }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card glass-card-hover rounded-3xl p-6 group cursor-default"
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{ background: glow, border: `1px solid ${color}25` }}
              >
                <Icon className="w-6 h-6" style={{ color }} />
              </div>

              <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">{description}</p>

              {/* Bottom accent line */}
              <div
                className="mt-5 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: `linear-gradient(to right, ${color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
