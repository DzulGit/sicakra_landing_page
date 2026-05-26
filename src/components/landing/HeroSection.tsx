"use client";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, Clock, Wifi } from "lucide-react";

const trustBadges = [
  { icon: Wifi, label: "Unlimited" },
  { icon: Shield, label: "Tanpa FUP" },
  { icon: Clock, label: "Support 24/7" },
  { icon: Zap, label: "Instalasi Cepat" },
];

const floatingStats = [
  { label: "Uptime", value: "99.9%", color: "#22C55E" },
  { label: "Speed", value: "100 Mbps", color: "#F5A623" },
  { label: "Latency", value: "< 5ms", color: "#60A5FA" },
];

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Background orbs */}
      <div className="glow-orb w-[700px] h-[700px] bg-[rgba(245,166,35,0.08)] -top-40 -left-60 animate-pulse-glow" />
      <div className="glow-orb w-[500px] h-[500px] bg-[rgba(96,165,250,0.05)] top-1/2 -right-60" />
      <div className="glow-orb w-[300px] h-[300px] bg-[rgba(245,166,35,0.06)] bottom-0 left-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Copy */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(245,166,35,0.3)] bg-[rgba(245,166,35,0.08)] backdrop-blur-xl text-sm font-semibold text-[#F5A623]">
                <Zap className="w-3.5 h-3.5" />
                Infrastruktur Internet Modern untuk Kalimantan
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-1"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-white">
                Internet Cepat,
              </h1>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-gold-gradient">
                Stabil, dan
              </h1>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-white">
                Tanpa Ribet.
              </h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-[#94A3B8] leading-relaxed max-w-lg"
            >
              Nikmati koneksi unlimited dengan performa stabil, support cepat,
              dan instalasi mudah mulai dari{" "}
              <span className="text-white font-semibold">Rp100rb/bulan.</span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a href="#paket" className="btn-gold px-7 py-3.5 text-base font-bold flex items-center gap-2 relative z-10">
                Lihat Paket
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#cara-daftar"
                className="btn-ghost px-7 py-3.5 text-base font-semibold"
              >
                Cara Berlangganan
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              {trustBadges.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/8 text-sm text-[#94A3B8]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#F5A623]" />
                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right - Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            {/* Glow behind card */}
            <div className="absolute inset-0 bg-[rgba(245,166,35,0.1)] rounded-3xl blur-3xl" />

            {/* Main dashboard card */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative gradient-border glass-card rounded-3xl p-6 shadow-card-default"
            >
              {/* Dashboard header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-[#94A3B8] mb-1">Network Dashboard</p>
                  <h3 className="text-white font-bold text-lg">SICAKRA Monitor</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-green-400 font-medium">LIVE</span>
                </div>
              </div>

              {/* Speed chart visual */}
              <div className="bg-[rgba(255,255,255,0.03)] rounded-2xl p-4 mb-4 border border-white/5">
                <div className="flex items-end justify-between gap-1 h-20">
                  {[40, 60, 45, 80, 65, 90, 75, 95, 70, 88, 92, 85].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                      className="flex-1 rounded-t-sm origin-bottom"
                      style={{
                        height: `${h}%`,
                        background: i === 11
                          ? "linear-gradient(to top, #F5A623, #FFD166)"
                          : "rgba(245,166,35,0.25)",
                      }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-[#94A3B8]">Kecepatan Download</span>
                  <span className="text-xs text-[#F5A623] font-semibold">92 Mbps</span>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3">
                {floatingStats.map(({ label, value, color }) => (
                  <div
                    key={label}
                    className="bg-[rgba(255,255,255,0.03)] rounded-xl p-3 border border-white/5"
                  >
                    <p className="text-xs text-[#94A3B8] mb-1">{label}</p>
                    <p className="font-bold text-sm" style={{ color }}>
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating small card - top right */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -top-6 -right-8 glass-card rounded-2xl px-4 py-3 border-[rgba(245,166,35,0.2)] shadow-glow-gold-sm"
              style={{ animation: "float 4s ease-in-out 1s infinite" }}
            >
              <p className="text-xs text-[#94A3B8]">Pelanggan Aktif</p>
              <p className="text-xl font-extrabold text-gold-gradient">500+</p>
            </motion.div>

            {/* Floating small card - bottom left */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-4 -left-8 glass-card rounded-2xl px-4 py-3 border-[rgba(96,165,250,0.2)]"
              style={{ animation: "float 5s ease-in-out 0.5s infinite" }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <p className="text-xs text-[#94A3B8]">Uptime bulan ini</p>
              </div>
              <p className="text-xl font-extrabold text-white mt-0.5">99.9%</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
