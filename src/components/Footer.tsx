"use client"

import { motion } from "framer-motion"
import { Mail, Phone, Instagram, Facebook } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold flex items-center gap-2">
              ⚡ Tukang Listrik Bandung
            </h3>
            <p className="text-blue-100 text-sm md:text-base leading-relaxed max-w-sm">
              Jasa listrik panggilan Bandung – instalasi, perbaikan korslet,
              tambah daya, hingga perawatan listrik rumah & kantor. 
              Cepat, rapi, bergaransi, dan siap 24 jam.
            </p>
          </motion.div>

          {/* Kontak + Sosmed */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-xl font-semibold mb-3 text-yellow-400">
              Hubungi Kami
            </h4>

            <div className="flex items-center gap-3 text-blue-100">
              <Mail className="w-5 h-5 text-yellow-400" />
              <a href="mailto:info@tukanglistrikbandung.com" className="hover:underline">
                info@tukanglistrikbandung.com
              </a>
            </div>

            <div className="flex items-center gap-3 text-blue-100">
              <Phone className="w-5 h-5 text-yellow-400" />
              <a
                href="https://wa.me/62818212902"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                +62 818 212 902 (WhatsApp)
              </a>
            </div>

            <div className="flex gap-4 mt-4">
              <a
                href="https://instagram.com/tukanglistrikbandung"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 transition"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://facebook.com/tukanglistrikbandung"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 transition"
              >
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Service Tagline / Keyword */}
        <div className="text-center mb-8">
          <p className="text-blue-200 text-sm">Layanan Unggulan:</p>
          <p className="font-semibold text-yellow-400 text-sm md:text-base">
            Tukang Listrik Bandung • Jasa listrik panggilan Bandung • 
            Ahli instalasi listrik rumah & kantor • Tukang listrik 24 jam Bandung • 
            Service listrik murah Bandung
          </p>
        </div>

        {/* Bottom */}
        <div className="border-t border-blue-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-blue-200">
          <p>© {new Date().getFullYear()} Tukang Listrik Bandung. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Made with ⚡ in Bandung</p>
        </div>
      </div>
    </footer>
  )
}
