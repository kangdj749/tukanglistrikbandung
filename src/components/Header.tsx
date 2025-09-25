"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { name: "Beranda", href: "#hero" },
  { name: "Layanan", href: "#layanan" },
  { name: "Mengapa Kami", href: "#trust" },
  { name: "Testimoni", href: "#testimoni" },
  { name: "FAQ", href: "#faq" },
  { name: "Kontak", href: "#cta" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 w-full z-50 font-sans">
      {/* Navbar Wrapper */}
      <div className="backdrop-blur-xl bg-blue-900/90 border-b border-blue-800 shadow-sm">
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between h-16">
          {/* Logo + Brand */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-yellow-400 overflow-hidden">
              <Image
                src="/logo_tukanglistrikbandung.png" // simpan file logo di public/logo-tlb.png
                alt="Logo Tukang Listrik Bandung"
                fill
                className="object-contain p-1"
                priority
              />
            </div>
            <span className="text-lg md:text-xl font-bold text-white group-hover:text-yellow-400 transition">
              Tukang Listrik Bandung
            </span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="relative text-blue-100 hover:text-yellow-400 transition group text-sm font-medium"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-yellow-400"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-blue-900/95 backdrop-blur-xl border-b border-blue-800 shadow-lg"
          >
            <nav className="flex flex-col p-6 space-y-4">
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-blue-100 hover:text-yellow-400 transition text-base font-medium"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
