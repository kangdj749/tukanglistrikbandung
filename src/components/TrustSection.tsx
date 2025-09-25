"use client"

import { CheckCircle2 } from "lucide-react"

export default function TrustSection() {
  const items = [
    "Tukang listrik berpengalaman & bersertifikat",
    "Siap melayani Bandung & sekitarnya",
    "Respon cepat & bisa panggilan darurat",
    "Harga transparan, tanpa biaya tersembunyi",
    "Garansi pengerjaan rapi & aman",
  ]

  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-extrabold text-blue-900 mb-10">
          Mengapa <span className="text-yellow-500">Pilih Kami?</span>
        </h2>

        {/* Items */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition"
            >
              <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <p className="text-base text-blue-900 font-medium text-left leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
