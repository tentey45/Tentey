'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface ProjectHeroProps {
  title: string
  category: string
  year: string
  image: string
  overview: string
}

export default function ProjectHero({ title, category, year, image, overview }: ProjectHeroProps) {
  return (
    <section className="relative h-screen flex items-center">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-dark-bg/60"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl"
        >
          <div className="mb-4">
            <span className="text-warm-beige font-medium">{category}</span>
            <span className="text-muted-gray mx-2">•</span>
            <span className="text-muted-gray">{year}</span>
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-soft-white mb-6">
            {title}
          </h1>
          <p className="text-lg text-muted-gray leading-relaxed">
            {overview}
          </p>
        </motion.div>
      </div>
    </section>
  )
}