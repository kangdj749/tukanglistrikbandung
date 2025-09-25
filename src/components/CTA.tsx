"use client"

import { motion } from "framer-motion"
import { PhoneCall } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CTA() {
  const whatsappNumber = "62882000015029" // tanpa 0
  const defaultMessage = encodeURIComponent(
    "Halo, saya butuh jasa tukang listrik di Bandung ⚡"
  )

  return (
    <section
      id="cta"
      className="py-16 bg-gradient-to-r from-blue-800 to-blue-900 text-white"
    >
      <div className="container mx-auto px-6 md:px-12 text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Butuh Tukang Listrik Cepat & Terpercaya di Bandung?
          </h2>
          <p className="text-blue-100 text-base md:text-lg leading-relaxed">
            Jangan tunggu listrik bermasalah makin parah.  
            Klik tombol di bawah ini untuk langsung konsultasi & pesan jasa listrik kami.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <Button
            asChild
            className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 rounded-xl px-8 py-5 text-lg md:text-xl font-bold shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <a
              href="/registrasi"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PhoneCall className="w-6 h-6 mr-2 inline-block" />
              Hubungi Sekarang via WhatsApp
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
