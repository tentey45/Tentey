'use client'

import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-dark-bg">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-bg/50"></div>
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-6xl lg:text-8xl font-medium tracking-widest text-white uppercase mb-6"
        >
          Tentey
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-sm sm:text-base text-gray-400 tracking-[0.2em] uppercase mb-8 font-light"
        >
          Photographer • Videographer • Filmmaker
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto font-light"
        >
          I capture stories through motion, light, and feeling.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <a
            href="/work"
            className="bg-white text-black px-12 py-4 font-medium uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors"
          >
            View My Work
          </a>
          <a
            href="/volunteer"
            className="border border-gray-600 text-white px-12 py-4 font-medium uppercase tracking-widest text-sm hover:border-white hover:bg-white hover:text-black transition-colors"
          >
            Volunteer
          </a>
        </motion.div>
      </div>
    </section>
  )
}