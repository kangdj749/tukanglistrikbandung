"use client"

import { useState } from "react"
import { useForm, SubmitHandler } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Zap } from "lucide-react"
import { toast } from "sonner"

// ====== Validasi Zod ======
const formSchema = z.object({
  nama: z.string().min(2, "Nama minimal 2 karakter"),
  nohp: z.string().min(8, "Nomor HP terlalu pendek").regex(/^[0-9+]+$/, "Hanya angka atau tanda +"),
  alamat: z.string().min(10, "Alamat terlalu singkat"),
  layanan: z.string().min(1, "Wajib pilih layanan"),
  catatan: z.string().optional(),
})
type FormValues = z.infer<typeof formSchema>

// Ganti URL WebApp Google Script kamu
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyydvP4SfGpOL-QRMsF0iO5hQNVrzFQquLtqoSmLbrwJlO9XeMgBFXx8tCRdE-dl28/exec"
const WHATSAPP_ADMIN = "62818212902" // WA teknisi

export default function RegistrasiSection() {
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  })

  const handleSubmitForm: SubmitHandler<FormValues> = async (data) => {
    if (submitting) return
    setSubmitting(true)

    try {
      // Kirim ke Google Sheet
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as any),
      })
      if (!res.ok) throw new Error("Gagal simpan ke Google Sheets")

      toast.success("Pemesanan berhasil ⚡", {
        description: "Anda akan diarahkan ke WhatsApp teknisi...",
      })

      // Redirect ke WhatsApp
      setTimeout(() => {
        const msg = [
          "Halo Tukang Listrik Bandung ⚡, saya ingin memesan layanan:",
          `Nama: ${data.nama}`,
          `No HP: ${data.nohp}`,
          `Alamat: ${data.alamat}`,
          `Jenis Layanan: ${data.layanan}`,
          data.catatan ? `Catatan: ${data.catatan}` : "",
        ].join("\n")

        window.location.href = `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(msg)}`
      }, 1500)
    } catch (err) {
      console.error(err)
      toast.error("Pemesanan Gagal ❌", {
        description: "Terjadi kesalahan saat mengirim data. Coba lagi ya 🙏",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="registrasi"
      className="relative py-20 px-4 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900"
    >
      {/* Overlay Radial Glow */}
      <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(circle_at_center,rgba(255,255,0,0.3),transparent_70%)]" />

      {/* Ikon dekorasi listrik */}
      <Zap className="absolute top-10 left-10 text-yellow-400 opacity-40 animate-pulse w-6 h-6" />
      <Zap className="absolute bottom-12 right-10 text-yellow-300 opacity-30 animate-bounce w-8 h-8" />

      <div className="w-full max-w-lg mx-auto">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-yellow-200 p-6 md:p-10">
          <h2 className="text-3xl font-extrabold text-blue-900 text-center drop-shadow-sm">
            Form Pemesanan Layanan ⚡
          </h2>
          <p className="text-sm text-gray-600 text-center mt-2">
            Isi data berikut untuk memesan{" "}
            <span className="font-semibold text-blue-800">tukang listrik Bandung</span>.  
            Setelah submit, Anda akan diarahkan ke WhatsApp teknisi untuk konfirmasi.
          </p>

          <form onSubmit={handleSubmit(handleSubmitForm)} className="mt-8 space-y-6">
            <FormInput
              label="Nama Lengkap"
              register={register("nama")}
              error={errors.nama?.message}
              placeholder="cth: Budi Santoso"
            />
            <FormInput
              label="No HP / WhatsApp"
              register={register("nohp")}
              error={errors.nohp?.message}
              placeholder="cth: 08123456789"
            />
            <FormInput
              label="Alamat Lengkap"
              register={register("alamat")}
              error={errors.alamat?.message}
              placeholder="cth: Jl. Merdeka No.10, Bandung"
            />
            <FormSelect
              label="Jenis Layanan"
              register={register("layanan")}
              error={errors.layanan?.message}
              options={[
                "Instalasi listrik rumah",
                "Instalasi kantor/toko",
                "Perbaikan listrik",
                "Service MCB",
                "Pemasangan stop kontak/lampu",
                "Konsultasi instalasi",
              ]}
            />
            <FormTextArea
              label="Catatan Tambahan (Opsional)"
              register={register("catatan")}
              error={errors.catatan?.message}
              placeholder="cth: Tolong bawa tangga untuk pasang lampu di plafon tinggi"
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-yellow-500 hover:bg-yellow-400 text-blue-900 font-bold py-3 shadow-lg hover:scale-105 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Mengirim...
                </>
              ) : (
                "⚡ Pesan Layanan Sekarang"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

// ========= Helper Components =========
function FormInput({ label, register, error, type = "text", placeholder }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-900 mb-1">{label}</label>
      <input
        type={type}
        {...register}
        placeholder={placeholder}
        className="w-full rounded-xl border border-blue-300 px-4 py-2.5 outline-none focus:ring-2 focus:ring-yellow-400 bg-white"
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  )
}

function FormSelect({ label, register, error, options }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-900 mb-1">{label}</label>
      <select
        {...register}
        className="w-full rounded-xl border border-blue-300 px-4 py-2.5 outline-none focus:ring-2 focus:ring-yellow-400 bg-white"
      >
        <option value="">-- Pilih {label} --</option>
        {options.map((opt: string) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  )
}

function FormTextArea({ label, register, error, placeholder }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-900 mb-1">{label}</label>
      <textarea
        {...register}
        placeholder={placeholder}
        rows={3}
        className="w-full rounded-xl border border-blue-300 px-4 py-2.5 outline-none focus:ring-2 focus:ring-yellow-400 bg-white"
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  )
}
