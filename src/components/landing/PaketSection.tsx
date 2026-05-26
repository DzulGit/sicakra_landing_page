"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Check, Zap, Star } from "lucide-react";
import type { Package } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://wifi-backend-978253671723.asia-southeast2.run.app";

// Fallback packages if API fails
const fallbackPackages: Package[] = [
  {
    id: "1",
    name: "Starter",
    price: 100000,
    speed: "10 Mbps",
    features: ["Unlimited data", "No FUP", "Support via WhatsApp", "Instalasi gratis"],
    active: true,
  },
  {
    id: "2",
    name: "Basic",
    price: 150000,
    speed: "20 Mbps",
    features: ["Unlimited data", "No FUP", "Support 24/7", "Instalasi gratis", "Garansi uptime 99%"],
    active: true,
    is_popular: false,
  },
  {
    id: "3",
    name: "Pro",
    price: 250000,
    speed: "50 Mbps",
    features: ["Unlimited data", "No FUP", "Priority support 24/7", "Instalasi gratis", "Garansi uptime 99%", "IP Publik"],
    active: true,
    is_popular: true,
  },
  {
    id: "4",
    name: "Ultra",
    price: 400000,
    speed: "100 Mbps",
    features: ["Unlimited data", "No FUP", "Dedicated support", "Instalasi gratis", "Garansi uptime 99.9%", "IP Publik", "Router premium"],
    active: true,
  },
];

function SkeletonCard() {
  return (
    <div className="glass-card rounded-3xl p-6 space-y-4">
      <div className="skeleton h-5 w-20 rounded-full" />
      <div className="skeleton h-10 w-32 rounded-xl" />
      <div className="skeleton h-4 w-24 rounded-full" />
      <div className="space-y-2 pt-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="skeleton w-4 h-4 rounded-full shrink-0" />
            <div className="skeleton h-3 w-full rounded-full" />
          </div>
        ))}
      </div>
      <div className="skeleton h-11 w-full rounded-full mt-4" />
    </div>
  );
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

interface PaketSectionProps {
  onSelectPackage?: (pkg: Package) => void;
}

export default function PaketSection({ onSelectPackage }: PaketSectionProps) {
  const { ref, isInView } = useInView(0.05);
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch(`${API_URL}/packages?active=true`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setPackages(Array.isArray(data) ? data : data.data || fallbackPackages);
      } catch {
        setPackages(fallbackPackages);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  const handleSelect = (pkg: Package) => {
    onSelectPackage?.(pkg);
    const formSection = document.getElementById("daftar");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="paket" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(245,166,35,0.03)] to-transparent" />
      <div className="glow-orb w-[500px] h-[500px] bg-[rgba(245,166,35,0.08)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.06)] text-sm text-[#F5A623] font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            Harga Transparan
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Pilih Paket{" "}
            <span className="text-gold-gradient">Favoritmu</span>
          </h2>
          <p className="text-[#94A3B8] text-lg leading-relaxed">
            Semua paket unlimited tanpa FUP, siap untuk streaming, gaming, dan kerja.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading
            ? [1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <SkeletonCard />
                </motion.div>
              ))
            : packages.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative rounded-3xl p-6 flex flex-col transition-all duration-300 cursor-pointer group ${
                    pkg.is_popular
                      ? "bg-gradient-to-b from-[rgba(245,166,35,0.15)] to-[rgba(245,166,35,0.05)] border border-[rgba(245,166,35,0.4)] shadow-glow-gold scale-105"
                      : "glass-card glass-card-hover"
                  }`}
                  onClick={() => handleSelect(pkg)}
                >
                  {/* Popular badge */}
                  {pkg.is_popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="flex items-center gap-1 px-4 py-1 rounded-full bg-gold-gradient text-[#050816] text-xs font-bold shadow-glow-gold-sm">
                        <Star className="w-3 h-3 fill-current" />
                        Paling Populer
                      </span>
                    </div>
                  )}

                  {/* Package name */}
                  <p className="text-sm font-semibold text-[#94A3B8] mb-3">{pkg.name}</p>

                  {/* Price */}
                  <div className="mb-1">
                    <span className={`text-4xl font-extrabold ${pkg.is_popular ? "text-gold-gradient" : "text-white"}`}>
                      {formatPrice(pkg.price)}
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8] mb-2">/bulan</p>

                  {/* Speed badge */}
                  <div
                    className={`inline-flex w-fit items-center gap-1 px-3 py-1 rounded-full text-sm font-bold mb-6 ${
                      pkg.is_popular
                        ? "bg-[rgba(245,166,35,0.2)] text-[#F5A623] border border-[rgba(245,166,35,0.3)]"
                        : "bg-white/5 text-white border border-white/10"
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    {pkg.speed}
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-white/5 mb-6" />

                  {/* Features */}
                  <ul className="space-y-3 flex-1 mb-6">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center mt-0.5 shrink-0 ${
                            pkg.is_popular ? "bg-[rgba(245,166,35,0.2)]" : "bg-white/5"
                          }`}
                        >
                          <Check className={`w-2.5 h-2.5 ${pkg.is_popular ? "text-[#F5A623]" : "text-[#94A3B8]"}`} />
                        </div>
                        <span className={`text-sm ${pkg.is_popular ? "text-white/90" : "text-[#94A3B8]"}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    className={`w-full py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                      pkg.is_popular
                        ? "btn-gold"
                        : "btn-ghost group-hover:border-[rgba(245,166,35,0.4)] group-hover:text-white"
                    }`}
                  >
                    {pkg.is_popular ? "Daftar Sekarang" : "Pilih Paket"}
                  </button>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
