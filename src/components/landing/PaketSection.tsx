"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Check, Zap, Sparkles } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://wifi-backend-978253671723.asia-southeast2.run.app";

interface Package {
  id: string;
  name: string;
  price: number;
  speed: string;
  features: string[];
  is_popular?: boolean;
  active: boolean;
}

const fallback: Package[] = [
  { id: "1", name: "Starter", price: 100000, speed: "10 Mbps", features: ["Unlimited data", "No FUP", "Support WhatsApp", "Instalasi gratis"], active: true },
  { id: "2", name: "Basic", price: 150000, speed: "20 Mbps", features: ["Unlimited data", "No FUP", "Support 24/7", "Instalasi gratis", "Garansi uptime 99%"], active: true },
  { id: "3", name: "Pro", price: 250000, speed: "50 Mbps", features: ["Unlimited data", "No FUP", "Priority support 24/7", "Instalasi gratis", "Garansi uptime 99%", "IP Publik"], active: true, is_popular: true },
  { id: "4", name: "Ultra", price: 400000, speed: "100 Mbps", features: ["Unlimited data", "No FUP", "Dedicated support", "Instalasi gratis", "Garansi uptime 99.9%", "IP Publik", "Router premium"], active: true },
];

function fmt(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);
}

function Skeleton() {
  return (
    <div className="glass-card rounded-2xl p-6 space-y-4">
      <div className="skeleton h-4 w-16 rounded-full" />
      <div className="skeleton h-9 w-28 rounded-xl" />
      <div className="skeleton h-3 w-20 rounded-full" />
      <div className="space-y-2 pt-3">
        {[1,2,3,4].map(i => (
          <div key={i} className="flex gap-2 items-center">
            <div className="skeleton w-3.5 h-3.5 rounded-full shrink-0" />
            <div className="skeleton h-3 w-full rounded-full" />
          </div>
        ))}
      </div>
      <div className="skeleton h-10 w-full rounded-full mt-3" />
    </div>
  );
}

export default function PaketSection() {
  const { ref, isInView } = useInView(0.05);
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/packages?active=true`)
      .then(r => r.json())
      .then(d => setPackages(Array.isArray(d) ? d : d.data || fallback))
      .catch(() => setPackages(fallback))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="paket" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(124,111,237,0.03)] to-transparent" />
      <div className="glow-orb w-[600px] h-[600px] bg-[rgba(124,111,237,0.08)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-16 max-w-2xl mx-auto">
          <span className="badge-purple mb-5 mx-auto">Harga Transparan</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight mt-4">
            Pilih Paket <span className="text-brand-gradient">Favoritmu</span>
          </h2>
          <p className="text-[#6B7280] text-lg leading-relaxed">
            Semua paket unlimited tanpa FUP, siap untuk streaming, gaming, dan kerja.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? [1,2,3,4].map(i => <Skeleton key={i} />)
            : packages.map((pkg, i) => (
              <motion.div key={pkg.id}
                initial={{ opacity: 0, y: 36 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onClick={() => { document.getElementById("daftar")?.scrollIntoView({ behavior: "smooth" }); }}
                className={`relative rounded-2xl p-6 flex flex-col cursor-pointer transition-all duration-300 group ${
                  pkg.is_popular
                    ? "bg-gradient-to-b from-[rgba(124,111,237,0.18)] to-[rgba(124,111,237,0.06)] border border-[rgba(124,111,237,0.35)] shadow-glow-purple scale-[1.03]"
                    : "glass-card glass-card-hover"
                }`}
              >
                {pkg.is_popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#7C6FED] to-[#A78BFA] text-white text-xs font-bold shadow-glow-purple-sm">
                      <Sparkles className="w-3 h-3" /> Populer
                    </span>
                  </div>
                )}

                <p className="text-xs font-semibold text-[#6B7280] mb-3 uppercase tracking-wider">{pkg.name}</p>
                <p className={`text-3xl font-extrabold mb-0.5 ${pkg.is_popular ? "text-brand-gradient" : "text-white"}`}>
                  {fmt(pkg.price)}
                </p>
                <p className="text-xs text-[#6B7280] mb-3">/bulan</p>

                <div className={`inline-flex w-fit items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold mb-5 ${
                  pkg.is_popular ? "bg-[rgba(124,111,237,0.2)] text-[#A78BFA] border border-[rgba(124,111,237,0.3)]"
                  : "bg-white/4 text-white/70 border border-white/8"
                }`}>
                  <Zap className="w-3 h-3" /> {pkg.speed}
                </div>

                <div className="w-full h-px bg-white/4 mb-5" />

                <ul className="space-y-2.5 flex-1 mb-5">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-start gap-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center mt-0.5 shrink-0 ${
                        pkg.is_popular ? "bg-[rgba(124,111,237,0.2)]" : "bg-white/5"
                      }`}>
                        <Check className={`w-2.5 h-2.5 ${pkg.is_popular ? "text-[#A78BFA]" : "text-[#6B7280]"}`} />
                      </div>
                      <span className={`text-xs leading-relaxed ${pkg.is_popular ? "text-white/80" : "text-[#6B7280]"}`}>{f}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${
                  pkg.is_popular ? "btn-primary relative z-10" : "btn-ghost"
                }`}>
                  {pkg.is_popular ? "Daftar Sekarang" : "Pilih Paket"}
                </button>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
