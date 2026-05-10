'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function SupportSection() {
  return (
    <section className="py-32 bg-[#050505] border-y border-gray-900 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          <h3 className="text-3xl sm:text-4xl font-medium text-white tracking-wide uppercase">
            Volunteer With Me
          </h3>
          <p className="text-gray-400 text-lg sm:text-xl leading-relaxed font-light max-w-2xl mx-auto">
            Experience real-world filmmaking, storytelling, and human-centered creative work. Join me in creating meaningful visual stories.
          </p>
          <Link href="/volunteer" className="inline-block mt-4">
            <button
              className="bg-white text-black px-12 py-4 font-medium uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors mt-4"
            >
              Learn More
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
