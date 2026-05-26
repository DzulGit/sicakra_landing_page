"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad Fauzi",
    role: "Gamer & Streamer",
    location: "Balikpapan",
    rating: 5,
    text: "Internet SICAKRA beneran stabil banget buat gaming. Ping rendah, nggak ada lag sama sekali. Highly recommended!",
    avatar: "AF",
    color: "#F5A623",
  },
  {
    name: "Siti Rahayu",
    role: "WFH Professional",
    location: "Samarinda",
    rating: 5,
    text: "Kerja dari rumah jadi lebih nyaman. Video call nggak pernah putus, upload file cepet. Support-nya juga responsif.",
    avatar: "SR",
    color: "#60A5FA",
  },
  {
    name: "Budi Santoso",
    role: "Pemilik Warung Kopi",
    location: "Bontang",
    rating: 5,
    text: "Pasang wifi buat warung kopi. Pelanggan seneng, koneksi nggak pernah mati. Instalasi juga cepet banget!",
    avatar: "BS",
    color: "#A78BFA",
  },
  {
    name: "Dewi Lestari",
    role: "Content Creator",
    location: "Balikpapan",
    rating: 5,
    text: "Upload konten besar-besar nggak masalah sama sekali. Speed-nya konsisten. Best investment buat creator!",
    avatar: "DL",
    color: "#34D399",
  },
  {
    name: "Randi Pratama",
    role: "Mahasiswa",
    location: "Kutai Kartanegara",
    rating: 5,
    text: "Harga terjangkau tapi kualitasnya premium. Nonton Netflix 4K lancar, tugas kuliah online nggak masalah.",
    avatar: "RP",
    color: "#F472B6",
  },
  {
    name: "Ibu Hendra",
    role: "Ibu Rumah Tangga",
    location: "Penajam",
    rating: 5,
    text: "Proses daftar gampang banget, langsung difollow up. Tekniksinya ramah dan cepat. Terima kasih SICAKRA!",
    avatar: "IH",
    color: "#FB923C",
  },
];

function TestimoniCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="glass-card rounded-3xl p-6 w-[320px] shrink-0 border-white/8 cursor-default hover:border-[rgba(245,166,35,0.2)] transition-all duration-300">
      <Quote className="w-6 h-6 text-[#F5A623]/40 mb-3" />
      <p className="text-[#94A3B8] text-sm leading-relaxed mb-5">"{t.text}"</p>
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-[#050816] shrink-0"
          style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}bb)` }}
        >
          {t.avatar}
        </div>
        <div>
          <p className="text-white font-semibold text-sm">{t.name}</p>
          <p className="text-[#94A3B8] text-xs">{t.role} • {t.location}</p>
        </div>
        <div className="ml-auto flex gap-0.5">
          {Array(t.rating).fill(null).map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-[#F5A623] text-[#F5A623]" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TestimoniSection() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.06)] text-sm text-[#F5A623] font-semibold mb-4">
            Apa Kata Mereka
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Dipercaya Oleh{" "}
            <span className="text-gold-gradient">500+ Pelanggan</span>
          </h2>
          <p className="text-[#94A3B8] text-lg">
            Bergabung dengan ratusan pelanggan yang sudah menikmati internet modern bersama SICAKRA.
          </p>
        </motion.div>
      </div>

      {/* Marquee - full width */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050816] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050816] to-transparent z-10 pointer-events-none" />

        {/* Row 1 */}
        <div className="flex gap-4 mb-4 overflow-hidden">
          <div className="flex gap-4 animate-marquee">
            {testimonials.map((t, i) => <TestimoniCard key={i} t={t} />)}
            {testimonials.map((t, i) => <TestimoniCard key={`dup-${i}`} t={t} />)}
          </div>
        </div>

        {/* Row 2 - reversed */}
        <div className="flex gap-4 overflow-hidden">
          <div className="flex gap-4 animate-marquee-reverse">
            {[...testimonials].reverse().map((t, i) => <TestimoniCard key={i} t={t} />)}
            {[...testimonials].reverse().map((t, i) => <TestimoniCard key={`dup-${i}`} t={t} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
