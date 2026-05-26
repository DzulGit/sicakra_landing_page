"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Users, Activity, Headphones, Timer } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Pelanggan Aktif", color: "#7C6FED" },
  { icon: Activity, value: "99%", label: "Uptime Stabil", color: "#34D399" },
  { icon: Headphones, value: "24/7", label: "Support Cepat", color: "#22D3EE" },
  { icon: Timer, value: "<24 Jam", label: "Instalasi", color: "#A78BFA" },
];

export default function StatsSection() {
  const { ref, isInView } = useInView();
  return (
    <section ref={ref} className="relative py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map(({ icon: Icon, value, label, color }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col gap-3 cursor-default"
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                <Icon className="w-4 h-4" style={{ color }} />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white leading-none mb-0.5">{value}</p>
                <p className="text-xs text-[#6B7280] font-medium">{label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
