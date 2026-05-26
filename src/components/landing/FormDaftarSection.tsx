"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Send, User, Phone, Mail, MapPin, Package, FileText, CheckCircle2, Loader2, Zap } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://wifi-backend-978253671723.asia-southeast2.run.app";

const schema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  phone: z.string().min(10, "Nomor HP tidak valid").max(15),
  email: z.string().email("Email tidak valid").optional().or(z.literal("")),
  address: z.string().min(10, "Alamat terlalu singkat"),
  package_id: z.string().min(1, "Pilih paket terlebih dahulu"),
  notes: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

interface Pkg { id: string; name: string; price: number; speed: string; active: boolean; }
const fallbackPkgs: Pkg[] = [
  { id: "1", name: "Starter", price: 100000, speed: "10 Mbps", active: true },
  { id: "2", name: "Basic", price: 150000, speed: "20 Mbps", active: true },
  { id: "3", name: "Pro", price: 250000, speed: "50 Mbps", active: true },
  { id: "4", name: "Ultra", price: 400000, speed: "100 Mbps", active: true },
];

const inp = "w-full bg-white/3 border border-white/8 text-white rounded-xl px-4 py-2.5 text-sm placeholder:text-[#6B7280]/50 transition-all duration-200 focus:border-[rgba(124,111,237,0.5)] focus:bg-white/5 outline-none";

function Field({ icon: Icon, label, error, children }: { icon: React.ElementType; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-[#6B7280] flex items-center gap-1.5">
        <Icon className="w-3 h-3 text-[#7C6FED]" /> {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-400">⚠ {error}</p>}
    </div>
  );
}

export default function FormDaftarSection() {
  const { ref, isInView } = useInView(0.05);
  const [packages, setPackages] = useState<Pkg[]>(fallbackPkgs);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    fetch(`${API_URL}/packages?active=true`)
      .then(r => r.json())
      .then(d => { const p = Array.isArray(d) ? d : d.data; if (p?.length) setPackages(p); })
      .catch(() => {});
  }, []);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
      toast.success("Pendaftaran berhasil! Tim kami akan menghubungi Anda segera.");
      reset();
    } catch {
      toast.error("Terjadi kesalahan. Coba lagi atau hubungi kami via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="daftar" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(124,111,237,0.03)] to-transparent" />
      <div className="glow-orb w-[500px] h-[500px] bg-[rgba(124,111,237,0.08)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left copy */}
          <motion.div initial={{ opacity: 0, x: -36 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }} className="lg:pt-4">
            <span className="badge-purple mb-5">Mulai Sekarang</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight leading-tight mt-4">
              Daftar dan nikmati{" "}
              <span className="text-brand-gradient">internet modern.</span>
            </h2>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-8">
              Isi formulir dan tim kami menghubungi Anda dalam 1×24 jam untuk proses selanjutnya.
            </p>
            <div className="space-y-3">
              {["Instalasi gratis tanpa biaya tambahan", "Tidak ada kontrak jangka panjang", "Bisa berhenti kapan saja", "Support 24/7 siap membantu"].map((item, i) => (
                <motion.div key={item} initial={{ opacity: 0, x: -16 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 + i * 0.07 }}
                  className="flex items-center gap-3 text-[#6B7280] text-sm">
                  <div className="w-4 h-4 rounded-full bg-[rgba(124,111,237,0.15)] flex items-center justify-center shrink-0">
                    <Zap className="w-2.5 h-2.5 text-[#7C6FED]" />
                  </div>
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div initial={{ opacity: 0, x: 36 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="glass-card gradient-border rounded-2xl p-10 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}
                  className="w-14 h-14 rounded-full bg-emerald-400/15 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                </motion.div>
                <h3 className="text-xl font-extrabold text-white mb-2">Pendaftaran Berhasil!</h3>
                <p className="text-[#6B7280] text-sm mb-6">Tim kami akan menghubungi Anda dalam 1×24 jam. Terima kasih telah memilih SICAKRA!</p>
                <button onClick={() => setSubmitted(false)} className="btn-primary px-7 py-2.5 text-sm font-bold relative z-10">Daftar Lagi</button>
              </motion.div>
            ) : (
              <div className="glass-card gradient-border rounded-2xl p-6">
                <h3 className="text-white font-bold text-lg mb-5">Formulir Pendaftaran</h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <Field icon={User} label="Nama Lengkap *" error={errors.name?.message}>
                    <input {...register("name")} placeholder="Masukkan nama lengkap" className={inp} />
                  </Field>
                  <Field icon={Phone} label="Nomor HP *" error={errors.phone?.message}>
                    <input {...register("phone")} placeholder="08xx-xxxx-xxxx" className={inp} />
                  </Field>
                  <Field icon={Mail} label="Email (opsional)" error={errors.email?.message}>
                    <input {...register("email")} type="email" placeholder="email@example.com" className={inp} />
                  </Field>
                  <Field icon={MapPin} label="Alamat Lengkap *" error={errors.address?.message}>
                    <textarea {...register("address")} placeholder="Masukkan alamat lengkap pemasangan" rows={3} className={`${inp} resize-none`} />
                  </Field>
                  <Field icon={Package} label="Pilih Paket *" error={errors.package_id?.message}>
                    <select {...register("package_id")} className={inp}>
                      <option value="" className="bg-[#0D0F1E]">-- Pilih Paket --</option>
                      {packages.map(p => (
                        <option key={p.id} value={p.id} className="bg-[#0D0F1E]">
                          {p.name} — {p.speed} — Rp{p.price.toLocaleString("id-ID")}/bln
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field icon={FileText} label="Catatan (opsional)">
                    <textarea {...register("notes")} placeholder="Ada pertanyaan atau catatan khusus?" rows={2} className={`${inp} resize-none`} />
                  </Field>
                  <button type="submit" disabled={loading}
                    className="btn-primary w-full py-3 text-sm font-bold flex items-center justify-center gap-2 relative z-10 disabled:opacity-60 disabled:cursor-not-allowed mt-2">
                    {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Mengirim...</> : <><Send className="w-4 h-4" /> Daftar Sekarang</>}
                  </button>
                  <p className="text-xs text-[#6B7280]/60 text-center">Dengan mendaftar, Anda menyetujui syarat dan ketentuan kami.</p>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
