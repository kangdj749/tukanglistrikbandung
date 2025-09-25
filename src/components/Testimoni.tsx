"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Andi, Bandung",
    text: "Pelayanan cepat & rapi. Panggilan darurat tengah malam pun tetap sigap datang.",
    rating: 5
  },
  {
    name: "Sinta, Cimahi",
    text: "Harga transparan, teknisi ramah & profesional. Sangat direkomendasikan!",
    rating: 5
  },
  {
    name: "Budi, Bandung",
    text: "Instalasi listrik kantor saya berjalan lancar & hasilnya rapi sekali.",
    rating: 5
  }
]

export default function Testimoni() {
  return (
    <section
      id="testimoni"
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
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">
            Testimoni Pelanggan
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Apa kata pelanggan tentang jasa listrik kami di Bandung.
          </p>
        </motion.div>

        {/* Grid Testimoni */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border border-blue-100 rounded-2xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 p-6"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(item.rating)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-5 h-5 text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">"{item.text}"</p>
              <p className="text-sm font-semibold text-blue-800">- {item.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
