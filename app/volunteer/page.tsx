'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'

export default function Volunteer() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-dark-bg text-soft-white font-sans">
      <Navbar />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-32">
        {/* 1. Hero Section */}
        <section className="text-center pt-16 max-w-4xl mx-auto space-y-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-wide text-white uppercase mb-6"
          >
            Volunteer With Me
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl text-gray-300 font-light tracking-widest uppercase mb-8"
          >
            Experience real-world filmmaking, storytelling, and human-centered creative work.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-400 leading-relaxed max-w-3xl mx-auto font-light"
          >
            Join me in creating meaningful visual stories about real life, people, emotions, and human experiences. This is a self-funded creative journey, and I am looking for passionate volunteers who want to learn, grow, and experience the real world of film, photography, and storytelling.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button
              onClick={scrollToContact}
              className="mt-12 inline-block bg-white text-black px-12 py-4 font-medium uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors"
            >
              Contact Me
            </button>
          </motion.div>
        </section>

        {/* 2. Honest Note Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto bg-[#050505] border border-gray-800 p-8 sm:p-12 text-center transition-colors duration-500"
          >
            <h2 className="text-xl uppercase tracking-widest font-medium mb-6 text-white flex items-center justify-center gap-3">
              <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Before You Join
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              This is a volunteer-based and self-funded creative project. <strong className="text-white font-medium">There is no payment or salary for this work.</strong> Instead, this is a space for people who genuinely love filming, photography, storytelling, and learning through real experience. You will gain practical experience, improve soft skills, and become part of meaningful creative projects.
            </p>
          </motion.div>
        </section>

        {/* 3. What You Can Learn Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl tracking-widest uppercase font-medium text-white mb-4">What You Can Gain</h2>
            <div className="w-12 h-[1px] bg-gray-500 mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Real Filming Experience",
                desc: "Learn how real-life stories are captured through camera movement, lighting, framing, and observation."
              },
              {
                title: "Storytelling & Creative Thinking",
                desc: "Understand how to turn real moments, emotions, and people's lives into meaningful visual stories."
              },
              {
                title: "Teamwork & Communication",
                desc: "Improve communication, responsibility, patience, and collaboration while working with others."
              },
              {
                title: "Portfolio & Personal Growth",
                desc: "Build creative experience that can support your future portfolio, confidence, and artistic direction."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#050505] p-8 border border-gray-800 hover:border-gray-500 transition-all duration-300"
              >
                <h3 className="text-lg font-medium tracking-wide uppercase mb-4 text-white">{item.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. Who Can Join Section */}
        <section className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl tracking-widest uppercase font-medium text-white mb-8">Who This Is For</h2>
            <p className="text-lg text-gray-400 leading-relaxed font-light">
              This opportunity is for people who love film, photography, editing, storytelling, real-life documentaries, or simply want to learn by doing. <strong className="text-white font-medium">You do not need to be perfect or professional.</strong> You only need curiosity, responsibility, respect, and a willingness to learn.
            </p>
          </motion.div>
        </section>

        {/* 5. Contact Section */}
        <section id="contact" className="py-12 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#050505] p-10 sm:p-16 text-center max-w-4xl mx-auto border border-gray-800"
          >
            <h2 className="text-2xl tracking-widest uppercase font-medium text-white mb-6">Let's Create Together</h2>
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              If you are interested in volunteering, collaborating, or learning through real creative projects, feel free to contact me through Instagram, Telegram, or Email.
            </p>

            <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/just_dowhat.ilove?igsh=MWM3NW84YjZzYXFrcQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 bg-[#0a0a0a] border border-gray-800 flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg className="w-6 h-6 text-white group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.203 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </div>
                <span className="text-xs uppercase tracking-widest font-medium text-gray-500 group-hover:text-white transition-colors">Instagram</span>
              </a>

              {/* Telegram */}
              <a
                href="https://t.me/ten_tey"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 bg-[#0a0a0a] border border-gray-800 flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg className="w-6 h-6 text-white group-hover:text-black transition-colors transform -translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.223-.548.223l.188-2.85 5.18-4.686c.223-.195-.054-.304-.346-.109l-6.4 4.032-2.76-.865c-.6-.188-.614-.6.126-.89l10.793-4.161c.498-.184.945.105.772.844z" />
                  </svg>
                </div>
                <span className="text-xs uppercase tracking-widest font-medium text-gray-500 group-hover:text-white transition-colors">Telegram</span>
              </a>

              {/* Email */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=cponhvorntey@gmail.com&su=Volunteer%20Collaboration&body=Hello%20Tentey%2C%20I%20am%20interested%20in%20volunteering%20with%20you."
                className="group flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 bg-[#0a0a0a] border border-gray-800 flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg className="w-6 h-6 text-white group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-xs uppercase tracking-widest font-medium text-gray-500 group-hover:text-white transition-colors">Email</span>
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
