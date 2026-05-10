'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function AboutPreview() {
  return (
    <section className="py-32 bg-[#050505] border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative w-full aspect-[4/5] bg-black border border-gray-900 overflow-hidden"
          >
            <Image
              src="/IMG_5404.JPG"
              alt="Tentey Portrait"
              fill
              className="object-cover grayscale"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-10"
          >
            <h3 className="text-3xl font-medium tracking-widest uppercase text-white">
              Tentey
            </h3>
            <div className="w-12 h-[1px] bg-gray-500"></div>
            <p className="text-gray-400 leading-relaxed font-light text-lg">
              I started photography, videography, and film because I truly love capturing real life, real emotions, and meaningful human stories. This journey is not always easy, especially when everything is self-funded, but I believe that if no one supports you at the beginning, you must become the first support for yourself.

              For me, loving something means trying to make it happen, step by step. With hard work, patience, and consistency, I believe small beginnings can grow into something meaningful.            </p>
            <Link
              href="/about"
              className="inline-block bg-white text-black px-12 py-4 font-medium uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors"
            >
              Learn More About Me
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
