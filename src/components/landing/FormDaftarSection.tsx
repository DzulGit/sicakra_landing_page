"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Send, User, Phone, Mail, MapPin, Package, FileText, Zap, CheckCircle2, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://wifi-backend-978253671723.asia-southeast2.run.app";

const schema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  phone: z.string().min(10, "Nomor HP tidak valid").max(15, "Nomor HP tidak valid"),
  email: z.string().email("Email tidak valid").optional().or(z.literal("")),
  address: z.string().min(10, "Alamat terlalu singkat"),
  package_id: z.string().min(1, "Pilih paket terlebih dahulu"),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Package {
  id: string;
  name: string;
  price: number;
  speed: string;
  active: boolean;
}

const fallbackPackages: Package[] = [
  { id: "1", name: "Starter", price: 100000, speed: "10 Mbps", active: true },
  { id: "2", name: "Basic", price: 150000, speed: "20 Mbps", active: true },
  { id: "3", name: "Pro", price: 250000, speed: "50 Mbps", active: true },
  { id: "4", name: "Ultra", price: 400000, speed: "100 Mbps", active: true },
];

function InputField({
  icon: Icon,
  label,
  error,
  children,
}: {
  icon: React.ElementType;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-[#94A3B8] flex items-center gap-2">
        <Icon className="w-3.5 h-3.5 text-[#F5A623]" />
        {label}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-400 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
}

export default function FormDaftarSection() {
  const { ref, isInView } = useInView(0.05);
  const [packages, setPackages] = useState<Package[]>(fallbackPackages);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    fetch(`${API_URL}/packages?active=true`)
      .then((r) => r.json())
      .then((data) => {
        const pkgs = Array.isArray(data) ? data : data.data;
        if (pkgs?.length) setPackages(pkgs);
      })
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

      if (!res.ok) throw new Error("Gagal mengirim pendaftaran");

      setSubmitted(true);
      toast.success("Pendaftaran berhasil! Tim kami akan menghubungi Anda segera.", {
        duration: 5000,
      });
      reset();
    } catch (err) {
      toast.error("Terjadi kesalahan. Silakan coba lagi atau hubungi kami via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm placeholder:text-[#94A3B8]/50 transition-all duration-200 focus:border-[rgba(245,166,35,0.5)] focus:bg-white/8 outline-none";

  return (
    <section id="daftar" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(245,166,35,0.03)] to-transparent" />
      <div className="glow-orb w-[500px] h-[500px] bg-[rgba(245,166,35,0.1)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:pt-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(245,166,35,0.2)] bg-[rgba(245,166,35,0.06)] text-sm text-[#F5A623] font-semibold mb-5">
              <Zap className="w-3.5 h-3.5" />
              Mulai Sekarang
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight leading-tight">
              Daftar dan nikmati{" "}
              <span className="text-gold-gradient">internet modern.</span>
            </h2>
            <p className="text-[#94A3B8] text-lg leading-relaxed mb-8">
              Isi formulir pendaftaran dan tim kami akan menghubungi Anda dalam
              waktu 1x24 jam untuk proses selanjutnya.
            </p>

            <div className="space-y-4">
              {[
                "Instalasi gratis tanpa biaya tambahan",
                "Tidak ada kontrak jangka panjang",
                "Bisa berhenti kapan saja",
                "Support 24/7 siap membantu",
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-3 text-[#94A3B8]"
                >
                  <div className="w-5 h-5 rounded-full bg-[rgba(245,166,35,0.15)] flex items-center justify-center shrink-0">
                    <Zap className="w-3 h-3 text-[#F5A623]" />
                  </div>
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card gradient-border rounded-3xl p-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-16 h-16 rounded-full bg-[rgba(34,197,94,0.15)] flex items-center justify-center mx-auto mb-5"
                >
                  <CheckCircle2 className="w-8 h-8 text-green-400" />
                </motion.div>
                <h3 className="text-2xl font-extrabold text-white mb-3">Pendaftaran Berhasil!</h3>
                <p className="text-[#94A3B8] mb-6">
                  Tim kami akan menghubungi Anda dalam 1x24 jam. Terima kasih telah memilih SICAKRA!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-gold px-8 py-3 text-sm font-bold relative z-10"
                >
                  Daftar Lagi
                </button>
              </motion.div>
            ) : (
              <div className="glass-card gradient-border rounded-3xl p-7 shadow-card-default">
                <h3 className="text-white font-bold text-xl mb-6">Formulir Pendaftaran</h3>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <InputField icon={User} label="Nama Lengkap *" error={errors.name?.message}>
                    <input
                      {...register("name")}
                      placeholder="Masukkan nama lengkap"
                      className={inputClass}
                    />
                  </InputField>

                  <InputField icon={Phone} label="Nomor HP *" error={errors.phone?.message}>
                    <input
                      {...register("phone")}
                      placeholder="08xx-xxxx-xxxx"
                      className={inputClass}
                    />
                  </InputField>

                  <InputField icon={Mail} label="Email (opsional)" error={errors.email?.message}>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="email@example.com"
                      className={inputClass}
                    />
                  </InputField>

                  <InputField icon={MapPin} label="Alamat Lengkap *" error={errors.address?.message}>
                    <textarea
                      {...register("address")}
                      placeholder="Masukkan alamat lengkap pemasangan"
                      rows={3}
                      className={`${inputClass} resize-none`}
                    />
                  </InputField>

                  <InputField icon={Package} label="Pilih Paket *" error={errors.package_id?.message}>
                    <select {...register("package_id")} className={inputClass}>
                      <option value="" className="bg-[#0B1120]">-- Pilih Paket --</option>
                      {packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.id} className="bg-[#0B1120]">
                          {pkg.name} — {pkg.speed} — Rp{pkg.price.toLocaleString("id-ID")}/bulan
                        </option>
                      ))}
                    </select>
                  </InputField>

                  <InputField icon={FileText} label="Catatan (opsional)">
                    <textarea
                      {...register("notes")}
                      placeholder="Ada pertanyaan atau catatan khusus?"
                      rows={2}
                      className={`${inputClass} resize-none`}
                    />
                  </InputField>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2 relative z-10 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Mengirim...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Daftar Sekarang
                      </>
                    )}
                  </button>

                  <p className="text-xs text-[#94A3B8] text-center">
                    Dengan mendaftar, Anda menyetujui syarat dan ketentuan yang berlaku.
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
