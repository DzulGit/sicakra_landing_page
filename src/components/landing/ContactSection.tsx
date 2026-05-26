"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { MessageCircle, Mail, Phone, Clock, MapPin, Instagram, Facebook } from "lucide-react";

const WA = "6281234567890";
const WA_MSG = encodeURIComponent("Halo SICAKRA, saya ingin bertanya tentang paket internet.");

export default function ContactSection() {
  const { ref, isInView } = useInView(0.05);
  return (
    <section id="kontak" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-[rgba(34,211,238,0.05)] top-1/2 -translate-y-1/2 -left-40" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-16 max-w-xl mx-auto">
          <span className="badge-purple mb-5 mx-auto">Hubungi Kami</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight mt-4">
            Ada pertanyaan?{" "}
            <span className="text-brand-gradient">Kami siap</span> membantu.
          </h2>
          <p className="text-[#6B7280]">Tim kami siap 24/7. Pilih cara yang paling nyaman.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, x: -36 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
            className="space-y-3">
            {[
              { icon: Clock, t: "Jam Operasional", d: "Senin – Minggu, 08.00 – 22.00 WITA\nSupport teknis: 24/7", c: "#7C6FED" },
              { icon: Phone, t: "Telepon", d: "+62 812-3456-7890\n+62 821-0987-6543", c: "#22D3EE" },
              { icon: Mail, t: "Email", d: "support@sicakra.id\ninfo@sicakra.id", c: "#A78BFA" },
              { icon: MapPin, t: "Kantor", d: "Jl. Ahmad Yani No. 123,\nBalikpapan, Kalimantan Timur", c: "#34D399" },
            ].map(({ icon: Icon, t, d, c }, i) => (
              <motion.div key={t} initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 + i * 0.07 }}
                className="glass-card rounded-xl p-4 flex items-start gap-3 hover:border-[rgba(124,111,237,0.2)] transition-all duration-300">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${c}12`, border: `1px solid ${c}25` }}>
                  <Icon className="w-4 h-4" style={{ color: c }} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-0.5">{t}</p>
                  <p className="text-[#6B7280] text-xs whitespace-pre-line leading-relaxed">{d}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 36 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-4">
            <div className="glass-card rounded-2xl p-8 flex-1 flex flex-col items-center justify-center text-center border-[rgba(124,111,237,0.15)] bg-[rgba(124,111,237,0.04)]">
              <div className="w-14 h-14 rounded-2xl bg-emerald-400/12 border border-emerald-400/25 flex items-center justify-center mb-5">
                <MessageCircle className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-xl font-extrabold text-white mb-2">Chat via WhatsApp</h3>
              <p className="text-[#6B7280] text-sm mb-6 leading-relaxed">Respon cepat dalam hitungan menit. Tanyakan apapun tentang paket, instalasi, atau tagihan.</p>
              <a href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_0_30px_rgba(52,211,153,0.35)] hover:-translate-y-1">
                <MessageCircle className="w-4 h-4" /> Hubungi via WhatsApp
              </a>
            </div>

            <div className="glass-card rounded-xl p-4 flex items-center justify-between">
              <p className="text-[#6B7280] text-sm">Ikuti kami:</p>
              <div className="flex gap-2">
                {[{ icon: Instagram, href: "#" }, { icon: Facebook, href: "#" }, { icon: MessageCircle, href: `https://wa.me/${WA}` }].map(({ icon: Icon, href }, i) => (
                  <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/4 hover:bg-[rgba(124,111,237,0.12)] border border-white/6 hover:border-[rgba(124,111,237,0.25)] flex items-center justify-center transition-all duration-200">
                    <Icon className="w-3.5 h-3.5 text-[#6B7280]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
