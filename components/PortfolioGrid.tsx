'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

interface Project {
  id: string
  title: string
  category: string
  year: string
  image: string
  slug: string
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Father how have you been',
    category: 'Films',
    year: '2026',
    image: '/father.jpg',
    slug: 'father-how-have-you-been'
  },
  {
    id: '2',
    title: 'Still Here',
    category: 'Films',
    year: '2025',
    image: '/still-here.JPG',
    slug: 'still-here'
  },
  {
    id: '3',
    title: 'Angkor Wat Collection',
    category: 'Photography',
    year: '2025',
    image: '/IMG_2620.JPG',
    slug: 'angkor-wat-collection'
  }
]

export default function PortfolioGrid() {
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'Photography', 'Videography', 'Films', 'Behind the Scenes']

  const filteredProjects = filter === 'All' ? projects : projects.filter(project => project.category === filter)

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-8 py-3 text-xs uppercase tracking-widest font-medium transition-colors border ${
              filter === category
                ? 'bg-white text-black border-white'
                : 'bg-black text-gray-500 border-gray-800 hover:text-white hover:border-gray-500'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="bg-black border border-gray-900 overflow-hidden flex flex-col h-full group transition-all duration-300"
          >
            <Link href={`/work/${project.slug}`} className="flex flex-col h-full">
              <div className="relative h-[320px] overflow-hidden bg-[#050505]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow bg-black">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-medium text-white leading-snug pr-4 tracking-wide">{project.title}</h3>
                  <span className="text-xs font-medium text-gray-500 shrink-0 mt-1 tracking-widest uppercase">{project.year}</span>
                </div>
                <p className="text-gray-400 text-sm tracking-widest uppercase font-light">{project.category}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}