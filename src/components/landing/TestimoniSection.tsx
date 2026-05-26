"use client";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Ahmad Fauzi", role: "Gamer & Streamer", loc: "Balikpapan", rating: 5, text: "Internet SICAKRA beneran stabil banget buat gaming. Ping rendah, nggak ada lag sama sekali.", av: "AF", color: "#7C6FED" },
  { name: "Siti Rahayu", role: "WFH Professional", loc: "Samarinda", rating: 5, text: "Kerja dari rumah jadi lebih nyaman. Video call nggak pernah putus, upload file cepet banget.", av: "SR", color: "#22D3EE" },
  { name: "Budi Santoso", role: "Pemilik Warung Kopi", loc: "Bontang", rating: 5, text: "Pasang wifi buat warung kopi, pelanggan seneng. Koneksi nggak pernah mati, instalasi cepet!", av: "BS", color: "#A78BFA" },
  { name: "Dewi Lestari", role: "Content Creator", loc: "Balikpapan", rating: 5, text: "Upload konten besar-besar nggak masalah sama sekali. Speed-nya konsisten, best investment!", av: "DL", color: "#34D399" },
  { name: "Randi Pratama", role: "Mahasiswa", loc: "Kutai Kartanegara", rating: 5, text: "Harga terjangkau tapi kualitas premium. Nonton Netflix 4K lancar, tugas kuliah online aman.", av: "RP", color: "#60A5FA" },
  { name: "Ibu Hendra", role: "Ibu Rumah Tangga", loc: "Penajam", rating: 5, text: "Proses daftar gampang banget, langsung difollow up. Teknisinya ramah dan cepat. Makasih SICAKRA!", av: "IH", color: "#F472B6" },
];

function Card({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="glass-card rounded-2xl p-5 w-[300px] shrink-0 border-white/6 hover:border-[rgba(124,111,237,0.2)] transition-all duration-300">
      <Quote className="w-5 h-5 text-[#7C6FED]/30 mb-3" />
      <p className="text-[#6B7280] text-sm leading-relaxed mb-4">"{t.text}"</p>
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
          style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}99)` }}>
          {t.av}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-xs">{t.name}</p>
          <p className="text-[#6B7280] text-[11px] truncate">{t.role} · {t.loc}</p>
        </div>
        <div className="flex gap-0.5">
          {Array(t.rating).fill(null).map((_, i) => <Star key={i} className="w-2.5 h-2.5 fill-[#7C6FED] text-[#7C6FED]" />)}
        </div>
      </div>
    </div>
  );
}

export default function TestimoniSection() {
  const { ref, isInView } = useInView(0.05);
  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto">
          <span className="badge-purple mb-5 mx-auto">Apa Kata Mereka</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight mt-4">
            Dipercaya <span className="text-brand-gradient">500+ Pelanggan</span>
          </h2>
          <p className="text-[#6B7280] text-lg">Bergabung dengan ratusan pelanggan yang sudah menikmati internet modern bersama SICAKRA.</p>
        </motion.div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#06070F] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#06070F] to-transparent z-10 pointer-events-none" />
        <div className="flex gap-3 mb-3 overflow-hidden">
          <div className="flex gap-3 animate-marquee">
            {testimonials.map((t, i) => <Card key={i} t={t} />)}
            {testimonials.map((t, i) => <Card key={`d${i}`} t={t} />)}
          </div>
        </div>
        <div className="flex gap-3 overflow-hidden">
          <div className="flex gap-3 animate-marquee-reverse">
            {[...testimonials].reverse().map((t, i) => <Card key={i} t={t} />)}
            {[...testimonials].reverse().map((t, i) => <Card key={`d${i}`} t={t} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
