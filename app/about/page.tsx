'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Navbar />
      <main className="pt-16">
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-6 uppercase tracking-wider">
                The People Behind the Stories
              </h1>
              <div className="w-12 h-[1px] bg-gray-500 mx-auto mb-8"></div>
              <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto font-light tracking-[0.2em] uppercase leading-relaxed">
                A creative journey built on friendship, trust, shared passion, and real-life storytelling.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1: Tentey */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-black border border-gray-900 overflow-hidden flex flex-col h-full group hover:border-gray-700 transition-colors duration-500"
              >
                <div className="relative w-full h-[400px] sm:h-[450px] overflow-hidden bg-[#050505]">
                  <Image
                    src="/IMG_5404.JPG"
                    alt="Tentey"
                    fill
                    className="object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow bg-black">
                  <h3 className="text-xl tracking-widest uppercase font-medium text-white mb-2">Me</h3>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-6 font-medium leading-relaxed">
                    Visual Storyteller · Photographer<br className="hidden sm:block lg:hidden xl:block" /> · Videographer · Filmmaker
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed font-light flex-grow">
                    I began this creative journey through photography, capturing real moments, quiet emotions, people, light, and everyday life. Over time, photography grew into videography, and videography became filmmaking — a deeper way to tell stories with emotion, memory, and human truth. My work focuses on real people, real experiences, and meaningful visual storytelling.
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Boren */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-black border border-gray-900 overflow-hidden flex flex-col h-full group hover:border-gray-700 transition-colors duration-500"
              >
                <div className="relative w-full h-[400px] sm:h-[450px] overflow-hidden bg-[#050505]">
                  <Image
                    src="/IMG_5407.JPG"
                    alt="Boren"
                    fill
                    className="object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow bg-black">
                  <h3 className="text-xl tracking-widest uppercase font-medium text-white mb-2">Boren</h3>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-6 font-medium leading-relaxed">
                    Supporter · Idea Partner<br className="hidden sm:block lg:hidden xl:block" /> · Creative Collaborator
                  </p>
                  <div className="flex flex-col flex-grow">
                    <p className="text-gray-400 text-sm leading-relaxed font-light mb-8">
                      Boren has been an important supporter and creative partner in this journey. Her ideas, encouragement, and belief helped bring meaningful film projects to life. With her support, "Father How Have You Been" and "Still Here" were completed, turning personal stories into visual works with emotional depth and honesty.
                    </p>
                    <div className="mt-auto pt-4 border-t border-gray-900">
                      <a
                        href="https://www.instagram.com/boren.love.142?igsh=MWh5YnN6bnJ0ZGQ3aw=="
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-gray-500 hover:text-white transition-colors group/link"
                      >
                        <svg className="w-5 h-5 group-hover/link:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.203 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                        </svg>
                        <span className="text-xs uppercase tracking-widest font-medium">Follow Boren</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Card 3: Tentey & Boren */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-black border border-gray-900 overflow-hidden flex flex-col h-full group hover:border-gray-700 transition-colors duration-500"
              >
                <div className="relative w-full h-[400px] sm:h-[450px] overflow-hidden bg-[#050505]">
                  <Image
                    src="/IMG_5405.JPG"
                    alt="Tentey and Boren"
                    fill
                    className="object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow bg-black">
                  <h3 className="text-xl tracking-widest uppercase font-medium text-white mb-2">Tentey & Boren</h3>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-6 font-medium leading-relaxed">
                    Almost 3 Years of Friendship<br className="hidden sm:block lg:hidden xl:block" /> & Creative Work
                  </p>
                  <div className="flex flex-col flex-grow">
                    <p className="text-gray-400 text-sm leading-relaxed font-light mb-8">
                      Me and Boren have known each other for almost three years. We first worked together after volunteering with the same organization, and since then, we have stayed connected through shared passion, trust, and creative vision. Together, we created meaningful films that reflect real life, emotion, and memory. Now, we hope to welcome more people who love film, photography, videography, and real human stories to join us on this journey.
                    </p>
                    <div className="mt-auto pt-6 border-t border-gray-900">
                      <p className="text-white text-sm font-medium tracking-wide">
                        If you share the same passion, we are happy to welcome you.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <h2 className="text-3xl font-medium text-white tracking-wide uppercase">
                Let's Create Together
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed font-light max-w-2xl mx-auto">
                I'm always excited to collaborate on new projects. Whether you're looking for a photographer for your next campaign, a videographer for your brand story, or a filmmaker for your creative vision, let's discuss how we can bring your ideas to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
                <a
                  href="/volunteer"
                  className="bg-white text-black px-10 py-4 font-medium uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors"
                >
                  Start a Conversation
                </a>
                <a
                  href="/work"
                  className="border border-gray-600 text-white px-10 py-4 font-medium uppercase tracking-widest text-sm hover:border-white hover:bg-white hover:text-black transition-colors"
                >
                  View My Work
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}