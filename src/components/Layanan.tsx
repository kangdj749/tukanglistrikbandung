"use client"

import { motion } from "framer-motion"
import {
  Zap,
  Plug,
  Power,
  Lightbulb,
  Fan,
  Monitor,
  ShieldCheck,
} from "lucide-react"

const services = [
  {
    icon: <Plug className="w-8 h-8 text-yellow-500" />,
    title: "Instalasi Listrik Baru Bandung",
    desc: "Ahli instalasi listrik rumah & kantor di Bandung dengan standar keamanan terbaik.",
  },
  {
    icon: <Zap className="w-8 h-8 text-yellow-500" />,
    title: "Perbaikan Listrik & Korslet",
    desc: "Jasa listrik panggilan Bandung untuk korslet, listrik mati, atau masalah jaringan lainnya.",
  },
  {
    icon: <Power className="w-8 h-8 text-yellow-500" />,
    title: "Tambah Daya & Perbaikan MCB",
    desc: "Tukang listrik 24 jam Bandung siap membantu upgrade daya PLN & perbaikan MCB rusak.",
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-yellow-500" />,
    title: "Instalasi Lampu & Panel",
    desc: "Pemasangan lampu, stop kontak, saklar, dan panel listrik modern untuk rumah & kantor.",
  },
  {
    icon: <Fan className="w-8 h-8 text-yellow-500" />,
    title: "Service Elektronik Ringan",
    desc: "Service listrik murah Bandung meliputi perbaikan AC, kipas angin, dan peralatan rumah tangga.",
  },
  {
    icon: <Monitor className="w-8 h-8 text-yellow-500" />,
    title: "Instalasi Kabel & CCTV",
    desc: "Pemasangan kabel LAN, TV, hingga sistem CCTV profesional untuk rumah & kantor Anda.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-yellow-500" />,
    title: "Perawatan Berkala",
    desc: "Tukang listrik Bandung menyediakan pengecekan & perawatan listrik agar tetap aman dan rapi.",
  },
]

export default function Layanan() {
  return (
    <section
      id="layanan"
      className="py-16 bg-gradient-to-b from-blue-50 via-white to-blue-50"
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
            Layanan Tukang Listrik Bandung
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kami menyediakan jasa listrik panggilan Bandung, mulai dari instalasi baru, 
            service listrik murah Bandung, hingga ahli instalasi listrik rumah & kantor.  
            Tim tukang listrik 24 jam Bandung selalu siap membantu kebutuhan darurat Anda.
          </p>
        </motion.div>

        {/* Grid Services */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="bg-white border border-blue-100 shadow-sm hover:shadow-md rounded-2xl p-6 flex flex-col items-center text-center transition-all hover:-translate-y-1"
            >
              <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-full bg-yellow-100">
                {item.icon}
              </div>
              <h3 className="font-semibold text-lg text-blue-800 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
