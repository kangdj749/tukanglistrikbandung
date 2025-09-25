"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] w-full flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden pt-24 md:pt-32 pb-24 md:pb-32">
      {/* Overlay Radial Glow */}
      <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(circle_at_center,rgba(255,255,0,0.3),transparent_70%)]" />

      {/* Floating Lightning Icons */}
      <Zap className="absolute top-10 left-10 text-yellow-400 opacity-50 animate-pulse w-6 h-6" />
      <Zap className="absolute bottom-20 right-12 text-yellow-300 opacity-40 animate-bounce w-8 h-8" />
      <Zap className="absolute top-1/3 right-1/4 text-yellow-500 opacity-60 animate-pulse w-5 h-5" />
      <Zap className="absolute bottom-10 left-1/4 text-yellow-400 opacity-50 animate-bounce w-7 h-7" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center text-white px-6 space-y-6 max-w-3xl"
      >
        <h1 className="font-extrabold leading-tight text-[clamp(2rem,6vw,3.5rem)] drop-shadow-md">
          🔌 Tukang Listrik Bandung <br />
          <span className="text-yellow-400">Cepat, Rapi, & Terpercaya 24 Jam</span>
        </h1>

        <p className="text-base md:text-lg text-blue-100/90 max-w-2xl mx-auto leading-relaxed">
          Kami melayani <span className="font-semibold text-yellow-300">jasa listrik panggilan Bandung</span>,  
          mulai dari perbaikan ringan, instalasi stop kontak & lampu, hingga  
          <span className="font-semibold text-yellow-300"> ahli instalasi listrik rumah & kantor</span>.  
          <span className="block font-semibold text-yellow-400 mt-2">
            Tukang listrik 24 jam Bandung siap membantu dengan service listrik murah & bergaransi.
          </span>
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
          <Button
            asChild
            className="bg-yellow-500 hover:bg-yellow-400 text-blue-900 rounded-2xl px-8 py-4 text-lg font-semibold shadow-lg hover:scale-105 transition"
          >
            <a
              href="/registrasi"
              target="_blank"
              rel="noopener noreferrer"
            >
              📞 Hubungi Tukang Listrik Sekarang
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
