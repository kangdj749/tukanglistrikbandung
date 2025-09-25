"use client"

import { motion } from "framer-motion"
import { Zap } from "lucide-react"

export default function TentangKami() {
  return (
    <section
      id="tentang"
      className="py-20 bg-gradient-to-b from-blue-50 via-white to-blue-50"
    >
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-3xl shadow-lg p-8 sm:p-12 border border-blue-100 flex flex-col items-center text-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
            
            {/* Icon + Heading */}
            <div className="flex flex-col items-center gap-4 mb-8">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-500">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-blue-800 leading-snug">
                Tentang Kami
              </h3>
            </div>

            {/* Content */}
            <div className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed space-y-6">
              <p>
                Kami adalah <span className="font-semibold text-blue-800">jasa tukang listrik profesional di Bandung</span> 
                dengan pengalaman lebih dari <span className="font-semibold">5 tahun</span>. 
                Mengutamakan <span className="text-yellow-500 font-semibold">keselamatan, kerapian, dan pelayanan cepat</span> 
                untuk setiap pelanggan.
              </p>

              <p>
                Kami percaya, listrik yang aman akan memberikan 
                <span className="font-semibold text-blue-800"> kenyamanan hidup bagi keluarga</span> 
                serta mendukung <span className="font-semibold text-yellow-500">kelancaran bisnis Anda</span>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
