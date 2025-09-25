"use client"

import { motion } from "framer-motion"
import { Wallet } from "lucide-react"

const prices = [
  { title: "Jasa perbaikan ringan", price: "Mulai Rp100.000" },
  { title: "Instalasi stop kontak / saklar / lampu", price: "Mulai Rp150.000" },
  { title: "Instalasi listrik rumah / kantor", price: "Mulai Rp500.000" },
  { title: "Tambah daya listrik & panel", price: "Mulai Rp750.000" },
]

export default function HargaJasa() {
  return (
    <section
      id="harga"
      className="py-16 bg-gradient-to-b from-white via-blue-50 to-white"
    >
      <div className="container mx-auto px-6 md:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-500">
              <Wallet className="w-7 h-7" />
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">
            Harga Jasa
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tarif layanan listrik transparan & fleksibel.  
            Harga dapat menyesuaikan lokasi serta tingkat kesulitan pekerjaan.
          </p>
        </motion.div>

        {/* Grid Harga */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {prices.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="bg-white border border-blue-100 rounded-2xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 p-6 flex flex-col text-center"
            >
              <h3 className="font-semibold text-lg text-blue-800 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-yellow-600 font-medium">{item.price}</p>
            </motion.div>
          ))}
        </div>

        {/* Catatan / Promo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <div className="inline-block bg-yellow-100 text-yellow-700 px-6 py-3 rounded-xl font-medium shadow-sm">
            ⚡ Konsultasi gratis sebelum pengerjaan – hubungi kami sekarang!
          </div>
        </motion.div>
      </div>
    </section>
  )
}
