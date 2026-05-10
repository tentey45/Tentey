'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-muted-gray mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-dark-card border border-muted-gray rounded-lg text-soft-white placeholder-muted-gray focus:outline-none focus:ring-2 focus:ring-warm-beige"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-muted-gray mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-dark-card border border-muted-gray rounded-lg text-soft-white placeholder-muted-gray focus:outline-none focus:ring-2 focus:ring-warm-beige"
            placeholder="your@email.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="projectType" className="block text-sm font-medium text-muted-gray mb-2">
          Project Type
        </label>
        <select
          id="projectType"
          name="projectType"
          value={formData.projectType}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-dark-card border border-muted-gray rounded-lg text-soft-white focus:outline-none focus:ring-2 focus:ring-warm-beige"
        >
          <option value="">Select project type</option>
          <option value="photography">Photography</option>
          <option value="videography">Videography</option>
          <option value="filmmaking">Filmmaking</option>
          <option value="consultation">Consultation</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-muted-gray mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className="w-full px-4 py-3 bg-dark-card border border-muted-gray rounded-lg text-soft-white placeholder-muted-gray focus:outline-none focus:ring-2 focus:ring-warm-beige resize-none"
          placeholder="Tell me about your project..."
        />
      </div>
      <button
        type="submit"
        className="w-full bg-warm-beige text-dark-bg px-8 py-4 rounded-full font-semibold text-lg hover:bg-opacity-80 transition-colors"
      >
        Send Message
      </button>
    </motion.form>
  )
}