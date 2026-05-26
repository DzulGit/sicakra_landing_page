"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "Apakah internet SICAKRA benar-benar unlimited tanpa FUP?", a: "Ya! Semua paket SICAKRA unlimited tanpa FUP. Streaming, gaming, dan download sepuasnya tanpa kecepatan melambat." },
  { q: "Berapa lama proses instalasi setelah pendaftaran?", a: "Setelah survey lokasi disetujui, instalasi dilakukan dalam kurang dari 24 jam oleh teknisi berpengalaman kami." },
  { q: "Apakah ada biaya instalasi atau pemasangan?", a: "Tidak ada biaya instalasi! Semua proses pemasangan gratis. Kamu cukup bayar biaya berlangganan bulanan." },
  { q: "Bagaimana cara melakukan pembayaran tagihan?", a: "Pembayaran bisa via transfer bank, dompet digital (OVO, GoPay, Dana), atau tunai. Notifikasi tagihan otomatis tersedia." },
  { q: "Apakah bisa upgrade atau downgrade paket?", a: "Bisa! Ubah paket kapan saja dengan menghubungi support kami. Perubahan berlaku di awal bulan berikutnya." },
  { q: "Bagaimana jika internet bermasalah atau mati?", a: "Support 24/7 via WhatsApp. Untuk gangguan teknis, teknisi datang dalam maksimal 4 jam setelah laporan diterima." },
  { q: "Apakah tersedia di semua area Kalimantan?", a: "Kami melayani beberapa kota di Kalimantan dan terus ekspansi. Hubungi kami untuk cek ketersediaan di area Anda." },
];

function Item({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
      className={`glass-card rounded-xl border transition-all duration-300 overflow-hidden ${open ? "border-[rgba(124,111,237,0.25)]" : "border-white/6 hover:border-white/10"}`}>
      <button onClick={() => setOpen(!open)} className="w-full px-5 py-4 flex items-center gap-3 text-left">
        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${open ? "bg-[rgba(124,111,237,0.2)] border border-[rgba(124,111,237,0.35)]" : "bg-white/4 border border-white/8"}`}>
          {open ? <Minus className="w-2.5 h-2.5 text-[#7C6FED]" /> : <Plus className="w-2.5 h-2.5 text-[#6B7280]" />}
        </div>
        <span className={`text-sm font-semibold transition-colors duration-300 ${open ? "text-white" : "text-[#6B7280]"}`}>{q}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: "easeInOut" }}>
            <p className="px-5 pb-4 pl-13 text-[#6B7280] text-sm leading-relaxed border-t border-white/4 pt-3 ml-8">{a}</p>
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
      <div className="glow-orb w-[400px] h-[400px] bg-[rgba(124,111,237,0.05)] top-1/2 -translate-y-1/2 right-0" />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="badge-purple mb-5 mx-auto">FAQ</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight mt-4">
            Pertanyaan <span className="text-brand-gradient">Sering Ditanya</span>
          </h2>
          <p className="text-[#6B7280]">Tidak menemukan jawaban? Chat kami via WhatsApp.</p>
        </motion.div>
        <div className="space-y-2">
          {faqs.map((f, i) => <Item key={i} q={f.q} a={f.a} i={i} />)}
        </div>
      </div>
    </section>
  );
}
