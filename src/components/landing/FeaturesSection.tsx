"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Wifi, Infinity, Zap, DollarSign, MapPin, Wrench } from "lucide-react";

const features = [
  { icon: Wifi, title: "Koneksi Stabil", desc: "Jaringan fiber optik premium dengan stabilitas tinggi untuk aktivitas harian tanpa gangguan.", color: "#7C6FED" },
  { icon: Infinity, title: "Unlimited Access", desc: "Bebas internetan tanpa batas FUP. Streaming, gaming, dan kerja tanpa khawatir kuota habis.", color: "#22D3EE" },
  { icon: Zap, title: "Support Responsif", desc: "Tim support siap 24/7 via WhatsApp. Masalah apapun diselesaikan dalam hitungan menit.", color: "#A78BFA" },
  { icon: DollarSign, title: "Harga Transparan", desc: "Tidak ada biaya tersembunyi. Harga yang tertera adalah yang kamu bayar, periode.", color: "#34D399" },
  { icon: MapPin, title: "Jangkauan Luas", desc: "Infrastruktur yang terus berkembang menjangkau lebih banyak area di Kalimantan.", color: "#60A5FA" },
  { icon: Wrench, title: "Instalasi Mudah", desc: "Teknisi berpengalaman siap datang dan pasang kurang dari 24 jam setelah pendaftaran.", color: "#F472B6" },
];

export default function FeaturesSection() {
  const { ref, isInView } = useInView(0.05);
  return (
    <section id="fitur" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-[rgba(124,111,237,0.07)] top-1/2 -translate-y-1/2 -right-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-16 max-w-2xl mx-auto">
          <span className="badge-purple mb-5 mx-auto">Kenapa SICAKRA?</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight mt-4">
            Kenapa SICAKRA <span className="text-brand-gradient">Berbeda?</span>
          </h2>
          <p className="text-[#6B7280] text-lg leading-relaxed">
            Kami membangun pengalaman internet yang modern, stabil, dan transparan untuk kebutuhan harian Anda.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 36 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass-card glass-card-hover rounded-2xl p-6 group cursor-default"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${color}12`, border: `1px solid ${color}20` }}>
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">{desc}</p>
              <div className="mt-5 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: `linear-gradient(to right, ${color}60, transparent)` }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
