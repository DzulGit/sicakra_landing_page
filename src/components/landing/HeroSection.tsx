"use client";
import { motion } from "framer-motion";
import { ArrowRight, Wifi, Shield, Clock, Zap } from "lucide-react";

const trustBadges = [
  { icon: Wifi, label: "Unlimited" },
  { icon: Shield, label: "Tanpa FUP" },
  { icon: Clock, label: "Support 24/7" },
  { icon: Zap, label: "Instalasi Cepat" },
];

export default function HeroSection() {
  return (
    <section id="beranda" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Background orbs */}
      <div className="glow-orb w-[800px] h-[800px] bg-[rgba(124,111,237,0.12)] -top-60 -left-80 animate-pulse-glow" />
      <div className="glow-orb w-[600px] h-[600px] bg-[rgba(34,211,238,0.06)] top-1/2 -right-80" />
      <div className="glow-orb w-[400px] h-[400px] bg-[rgba(124,111,237,0.08)] bottom-0 left-1/3" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}
          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="badge-purple">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C6FED] animate-pulse" />
                Infrastruktur Internet Modern untuk Kalimantan
              </span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[1.06] tracking-[-0.02em] text-white">
                Internet Cepat,{" "}
                <span className="text-brand-gradient">Stabil,</span>
                <br />dan Tanpa Ribet.
              </h1>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-[#6B7280] leading-relaxed max-w-md">
              Nikmati koneksi unlimited dengan performa stabil, support cepat, dan instalasi mudah mulai dari{" "}
              <span className="text-white font-semibold">Rp100.000/bulan.</span>
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3">
              <a href="#paket" className="btn-primary px-7 py-3.5 text-sm font-bold flex items-center gap-2 relative z-10">
                Lihat Paket <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#cara-daftar" className="btn-ghost px-7 py-3.5 text-sm font-semibold">
                Cara Berlangganan
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2">
              {trustBadges.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/3 border border-white/6 text-xs text-[#6B7280] font-medium">
                  <Icon className="w-3 h-3 text-[#7C6FED]" /> {label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-[rgba(124,111,237,0.08)] rounded-3xl blur-3xl" />

            {/* Main card */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative glass-card gradient-border rounded-3xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-[#6B7280] mb-0.5">Network Dashboard</p>
                  <h3 className="text-white font-bold">SICAKRA Monitor</h3>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/4 border border-white/6">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-400 font-medium">LIVE</span>
                </div>
              </div>

              {/* Chart */}
              <div className="bg-white/2 rounded-2xl p-4 mb-4 border border-white/4">
                <div className="flex items-end justify-between gap-1 h-20">
                  {[35, 55, 42, 75, 60, 88, 70, 95, 72, 90, 85, 92].map((h, i) => (
                    <motion.div key={i}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                      className="flex-1 rounded-t origin-bottom"
                      style={{
                        height: `${h}%`,
                        background: i >= 10
                          ? "linear-gradient(to top, #7C6FED, #22D3EE)"
                          : "rgba(124,111,237,0.2)",
                      }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2.5">
                  <span className="text-xs text-[#6B7280]">Kecepatan Download</span>
                  <span className="text-xs text-[#A78BFA] font-semibold">92 Mbps</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Uptime", value: "99.9%", color: "#34D399" },
                  { label: "Speed", value: "100 Mbps", color: "#7C6FED" },
                  { label: "Latency", value: "< 5ms", color: "#22D3EE" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="bg-white/2 rounded-xl p-3 border border-white/4">
                    <p className="text-xs text-[#6B7280] mb-1">{label}</p>
                    <p className="font-bold text-sm" style={{ color }}>{value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating cards */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -top-5 -right-8 glass-card rounded-2xl px-4 py-3 border border-[rgba(124,111,237,0.2)]"
              style={{ animation: "float 5s ease-in-out 1s infinite" }}
            >
              <p className="text-xs text-[#6B7280]">Pelanggan Aktif</p>
              <p className="text-xl font-extrabold text-brand-gradient">500+</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-4 -left-8 glass-card rounded-2xl px-4 py-3 border border-white/6"
              style={{ animation: "float 6s ease-in-out 0.5s infinite" }}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-xs text-[#6B7280]">Uptime bulan ini</p>
              </div>
              <p className="text-xl font-extrabold text-white">99.9%</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
