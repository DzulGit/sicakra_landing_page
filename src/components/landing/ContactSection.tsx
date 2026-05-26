"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { MessageCircle, Mail, Phone, Clock, MapPin, Instagram, Facebook } from "lucide-react";

const WA_NUMBER = "6281234567890"; // Ganti dengan nomor WA SICAKRA
const WA_MESSAGE = encodeURIComponent("Halo SICAKRA, saya ingin bertanya tentang paket internet.");

export default function ContactSection() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="kontak" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-[rgba(34,197,94,0.05)] top-1/2 -translate-y-1/2 -left-40" />
      <div className="glow-orb w-[400px] h-[400px] bg-[rgba(245,166,35,0.06)] -bottom-40 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.06)] text-sm text-[#F5A623] font-semibold mb-4">
            Hubungi Kami
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Ada pertanyaan?{" "}
            <span className="text-gold-gradient">Kami siap</span>{" "}
            membantu.
          </h2>
          <p className="text-[#94A3B8] text-lg">
            Tim kami siap membantu Anda 24/7. Pilih cara yang paling nyaman.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            {[
              {
                icon: Clock,
                title: "Jam Operasional",
                desc: "Senin – Minggu, 08.00 – 22.00 WITA\nSupport teknis: 24/7",
                color: "#F5A623",
              },
              {
                icon: Phone,
                title: "Telepon",
                desc: "+62 812-3456-7890\n+62 821-0987-6543",
                color: "#60A5FA",
              },
              {
                icon: Mail,
                title: "Email",
                desc: "support@sicakra.id\ninfo@sicakra.id",
                color: "#A78BFA",
              },
              {
                icon: MapPin,
                title: "Kantor",
                desc: "Jl. Ahmad Yani No. 123,\nBalikpapan, Kalimantan Timur",
                color: "#34D399",
              },
            ].map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:border-[rgba(245,166,35,0.2)] transition-all duration-300"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">{title}</p>
                  <p className="text-[#94A3B8] text-sm whitespace-pre-line">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right - WA CTA */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-5"
          >
            {/* WhatsApp card */}
            <div className="glass-card rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center border-[rgba(34,197,94,0.2)] bg-[rgba(34,197,94,0.04)]">
              <div className="w-16 h-16 rounded-2xl bg-[rgba(34,197,94,0.15)] border border-[rgba(34,197,94,0.3)] flex items-center justify-center mb-5">
                <MessageCircle className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-2">Chat via WhatsApp</h3>
              <p className="text-[#94A3B8] mb-7 leading-relaxed">
                Respon cepat dalam hitungan menit. Tanyakan apapun tentang paket, instalasi, atau tagihan.
              </p>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-base flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] hover:-translate-y-1"
              >
                <MessageCircle className="w-5 h-5" />
                Hubungi via WhatsApp
              </a>
            </div>

            {/* Social media */}
            <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
              <p className="text-[#94A3B8] text-sm font-medium">Ikuti kami di:</p>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[rgba(245,166,35,0.1)] border border-white/10 hover:border-[rgba(245,166,35,0.3)] flex items-center justify-center transition-all duration-200"
                >
                  <Instagram className="w-4 h-4 text-[#94A3B8] hover:text-[#F5A623]" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[rgba(245,166,35,0.1)] border border-white/10 hover:border-[rgba(245,166,35,0.3)] flex items-center justify-center transition-all duration-200"
                >
                  <Facebook className="w-4 h-4 text-[#94A3B8]" />
                </a>
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[rgba(34,197,94,0.1)] border border-white/10 hover:border-[rgba(34,197,94,0.3)] flex items-center justify-center transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4 text-[#94A3B8]" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
