"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { TrendingUp, CreditCard, Users, Wifi, BarChart3 } from "lucide-react";

export default function ShowcaseSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-[600px] h-[600px] bg-[rgba(96,165,250,0.05)] -bottom-40 -left-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(96,165,250,0.2)] bg-[rgba(96,165,250,0.06)] text-sm text-[#60A5FA] font-semibold mb-5">
              Platform Modern
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight leading-tight">
              Kelola semua{" "}
              <span className="text-gold-gradient">dalam satu</span>{" "}
              dashboard.
            </h2>
            <p className="text-[#94A3B8] text-lg leading-relaxed mb-8">
              Pantau penggunaan internet, kelola pembayaran, dan akses support —
              semua tersedia di platform SICAKRA yang intuitif dan modern.
            </p>

            <div className="space-y-4">
              {[
                { icon: BarChart3, title: "Real-time monitoring", desc: "Pantau kecepatan dan penggunaan secara live" },
                { icon: CreditCard, title: "Pembayaran mudah", desc: "Bayar tagihan dengan berbagai metode pembayaran" },
                { icon: Users, title: "Manajemen akun", desc: "Kelola akun dan profil kapan saja" },
              ].map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[rgba(245,166,35,0.1)] border border-[rgba(245,166,35,0.2)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#F5A623]" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">{title}</p>
                    <p className="text-[#94A3B8] text-sm">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Layered cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-[480px]"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-[rgba(245,166,35,0.06)] rounded-3xl blur-3xl" />

            {/* Main card - Analytics */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-0 right-8 glass-card rounded-3xl p-5 border-white/10"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#F5A623]" />
                  <span className="text-sm font-semibold text-white">Analytics</span>
                </div>
                <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">+12%</span>
              </div>
              {/* Mini chart */}
              <div className="flex items-end gap-1 h-16 mb-3">
                {[30, 55, 40, 70, 60, 85, 72, 90, 80, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                      height: `${h}%`,
                      background: i >= 8
                        ? "linear-gradient(to top, #F5A623, #FFD166)"
                        : "rgba(245,166,35,0.2)",
                    }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-xs text-[#94A3B8]">
                <span>Penggunaan bulan ini</span>
                <span className="text-[#F5A623] font-semibold">847 GB</span>
              </div>
            </motion.div>

            {/* Payment card */}
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-12 right-0 left-8 glass-card rounded-3xl p-5 border-white/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F5A623] to-[#FFD166] flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-[#050816]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Pembayaran</p>
                  <p className="text-xs text-[#94A3B8]">Bulan ini</p>
                </div>
                <span className="ml-auto text-green-400 text-sm font-bold">Lunas</span>
              </div>
              <div className="bg-white/3 rounded-xl p-3 border border-white/5">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#94A3B8]">Paket Pro • 50 Mbps</span>
                  <span className="text-sm font-bold text-white">Rp250.000</span>
                </div>
              </div>
            </motion.div>

            {/* Floating wifi card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-4 glass-card rounded-2xl p-3 border-[rgba(245,166,35,0.2)]"
              style={{ animation: "float 5s ease-in-out 2s infinite" }}
            >
              <Wifi className="w-5 h-5 text-[#F5A623] mb-1" />
              <p className="text-xs text-[#94A3B8]">Signal</p>
              <p className="text-sm font-bold text-white">Excellent</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
