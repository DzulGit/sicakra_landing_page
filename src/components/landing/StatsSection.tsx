"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Users, Activity, Headphones, Timer } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Pelanggan Aktif", color: "#F5A623" },
  { icon: Activity, value: "99%", label: "Uptime Stabil", color: "#22C55E" },
  { icon: Headphones, value: "24/7", label: "Support Cepat", color: "#60A5FA" },
  { icon: Timer, value: "<24 Jam", label: "Instalasi", color: "#A78BFA" },
];

export default function StatsSection() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="relative py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, value, label, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col items-start gap-3 shadow-card-default cursor-default"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${color}18`, border: `1px solid ${color}30` }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <div>
                <p className="text-3xl font-extrabold text-white leading-none mb-1">{value}</p>
                <p className="text-sm text-[#94A3B8] font-medium">{label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
