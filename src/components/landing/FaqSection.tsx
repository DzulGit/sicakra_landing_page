"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Apakah internet SICAKRA benar-benar unlimited tanpa FUP?",
    a: "Ya, benar! Semua paket SICAKRA menggunakan koneksi unlimited tanpa FUP (Fair Usage Policy). Kamu bebas streaming, gaming, dan download sepuasnya tanpa khawatir kecepatan melambat.",
  },
  {
    q: "Berapa lama proses instalasi setelah pendaftaran?",
    a: "Setelah survey lokasi disetujui, instalasi dilakukan dalam waktu kurang dari 24 jam. Tim teknisi kami yang berpengalaman akan datang dan memastikan semua terpasang dengan baik.",
  },
  {
    q: "Apakah ada biaya instalasi atau pemasangan?",
    a: "Tidak ada biaya instalasi! Semua proses pemasangan gratis tanpa biaya tambahan apapun. Kamu cukup membayar biaya berlangganan bulanan sesuai paket yang dipilih.",
  },
  {
    q: "Bagaimana cara melakukan pembayaran tagihan?",
    a: "Pembayaran bisa dilakukan melalui transfer bank, dompet digital (OVO, GoPay, Dana), atau tunai langsung ke petugas kami. Kami juga menyediakan notifikasi tagihan otomatis.",
  },
  {
    q: "Apakah bisa upgrade atau downgrade paket?",
    a: "Bisa! Kamu bisa ubah paket kapan saja dengan menghubungi tim support kami. Perubahan paket akan berlaku di awal bulan berikutnya.",
  },
  {
    q: "Bagaimana jika internet bermasalah atau mati?",
    a: "Tim support kami siap 24/7 via WhatsApp. Untuk gangguan teknis, teknisi akan datang dalam waktu maksimal 4 jam setelah laporan diterima.",
  },
  {
    q: "Apakah tersedia di semua area Kalimantan?",
    a: "Saat ini kami melayani beberapa kota di Kalimantan dan terus memperluas jangkauan. Silakan isi formulir pendaftaran atau hubungi kami untuk cek ketersediaan di area Anda.",
  },
];

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`glass-card rounded-2xl border transition-all duration-300 overflow-hidden ${
        open ? "border-[rgba(245,166,35,0.3)]" : "border-white/8 hover:border-white/15"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-5 flex items-center gap-4 text-left"
      >
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
            open
              ? "bg-[rgba(245,166,35,0.2)] border border-[rgba(245,166,35,0.4)]"
              : "bg-white/5 border border-white/10"
          }`}
        >
          {open ? (
            <Minus className="w-3 h-3 text-[#F5A623]" />
          ) : (
            <Plus className="w-3 h-3 text-[#94A3B8]" />
          )}
        </div>
        <span className={`font-semibold transition-colors duration-300 ${open ? "text-white" : "text-[#94A3B8]"}`}>
          {q}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-5 ml-10 text-[#94A3B8] text-sm leading-relaxed border-t border-white/5 pt-4">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FaqSection() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="faq" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-[400px] h-[400px] bg-[rgba(245,166,35,0.05)] top-1/2 -translate-y-1/2 right-0" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.06)] text-sm text-[#F5A623] font-semibold mb-4">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Pertanyaan yang{" "}
            <span className="text-gold-gradient">Sering Ditanya</span>
          </h2>
          <p className="text-[#94A3B8] text-lg">
            Tidak menemukan jawaban? Hubungi kami via WhatsApp.
          </p>
        </motion.div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FaqItem key={i} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
