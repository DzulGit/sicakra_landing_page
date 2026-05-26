"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { TrendingUp, CreditCard, Wifi, BarChart3 } from "lucide-react";

export default function ShowcaseSection() {
  const { ref, isInView } = useInView(0.1);
  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-[rgba(34,211,238,0.05)] -bottom-40 -left-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <span className="badge-purple mb-5">Platform Modern</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight leading-tight mt-4">
              Kelola semua dalam{" "}
              <span className="text-brand-gradient">satu dashboard.</span>
            </h2>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-8">
              Pantau penggunaan internet, kelola pembayaran, dan akses support — semua tersedia di platform SICAKRA yang intuitif.
            </p>
            <div className="space-y-4">
              {[
                { icon: BarChart3, t: "Real-time monitoring", d: "Pantau kecepatan dan penggunaan secara live", c: "#7C6FED" },
                { icon: CreditCard, t: "Pembayaran mudah", d: "Bayar tagihan dengan berbagai metode pembayaran", c: "#22D3EE" },
                { icon: Wifi, t: "Status jaringan", d: "Cek status koneksi kapan saja dan di mana saja", c: "#A78BFA" },
              ].map(({ icon: Icon, t, d, c }, i) => (
                <motion.div key={t} initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1 }} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${c}12`, border: `1px solid ${c}20` }}>
                    <Icon className="w-4 h-4" style={{ color: c }} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t}</p>
                    <p className="text-[#6B7280] text-sm">{d}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }} className="relative h-[440px]">
            <div className="absolute inset-0 bg-[rgba(124,111,237,0.05)] rounded-3xl blur-3xl" />

            <motion.div animate={{ y: [-6, 6, -6] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-0 right-8 glass-card rounded-2xl p-5 border-white/6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#7C6FED]" />
                  <span className="text-sm font-semibold text-white">Analytics</span>
                </div>
                <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full font-medium">+12%</span>
              </div>
              <div className="flex items-end gap-1 h-14 mb-3">
                {[30,55,40,70,60,85,72,90,80,95].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t" style={{
                    height: `${h}%`,
                    background: i >= 8 ? "linear-gradient(to top, #7C6FED, #22D3EE)" : "rgba(124,111,237,0.18)",
                  }} />
                ))}
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#6B7280]">Penggunaan bulan ini</span>
                <span className="text-[#A78BFA] font-semibold">847 GB</span>
              </div>
            </motion.div>

            <motion.div animate={{ y: [6, -6, 6] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-10 right-0 left-8 glass-card rounded-2xl p-5 border-white/6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#7C6FED] to-[#22D3EE] flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Pembayaran</p>
                  <p className="text-xs text-[#6B7280]">Bulan ini</p>
                </div>
                <span className="ml-auto text-emerald-400 text-sm font-bold">Lunas</span>
              </div>
              <div className="bg-white/3 rounded-xl p-3 border border-white/4">
                <div className="flex justify-between">
                  <span className="text-xs text-[#6B7280]">Paket Pro • 50 Mbps</span>
                  <span className="text-sm font-bold text-white">Rp250.000</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}
              className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-3 glass-card rounded-2xl p-3 border border-[rgba(124,111,237,0.2)]"
              style={{ animation: "float 5s ease-in-out 2s infinite" }}>
              <Wifi className="w-4 h-4 text-[#7C6FED] mb-1" />
              <p className="text-[10px] text-[#6B7280]">Signal</p>
              <p className="text-sm font-bold text-white">Excellent</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
