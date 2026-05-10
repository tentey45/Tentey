'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface FeaturedWorkCardProps {
  title: string
  category: string
  year: string
  image: string
  slug: string
  description: string
}

export default function FeaturedWorkCard({ title, category, year, image, slug, description }: FeaturedWorkCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="bg-black border border-gray-900 overflow-hidden transition-all duration-300 flex flex-col h-full group"
    >
      <Link href={`/work/${slug}`} className="flex flex-col h-full">
        <div className="relative w-full h-[320px] overflow-hidden bg-[#050505]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Category Badge */}
          <div className="absolute top-4 left-4 bg-black px-3 py-1 text-xs font-medium tracking-widest text-white uppercase border border-gray-800">
            {category}
          </div>
        </div>
        <div className="p-6 flex flex-col flex-grow bg-black">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-medium text-white leading-snug pr-4 tracking-wide">{title}</h3>
            <span className="text-xs font-medium text-gray-500 shrink-0 mt-1 tracking-widest uppercase">{year}</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed flex-grow font-light">
            {description}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}