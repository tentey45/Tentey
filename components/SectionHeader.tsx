'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  title: string
  subtitle?: string
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-6 uppercase tracking-wider">
        {title}
      </h2>
      <div className="w-12 h-[1px] bg-gray-500 mx-auto mb-8"></div>
      {subtitle && (
        <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}