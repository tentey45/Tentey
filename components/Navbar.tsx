'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-black border-b border-gray-900 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="text-white text-xl uppercase tracking-[0.2em] font-medium">
              Tentey
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-10">
            <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-widest">
              Home
            </Link>
            <Link href="/work" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-widest">
              Work
            </Link>
            <Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-widest">
              About
            </Link>
            <Link href="/volunteer" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-widest">
              Volunteer
            </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden border-t border-gray-900">
            <div className="px-4 py-6 space-y-4 bg-black">
              <Link href="/" className="block text-gray-400 hover:text-white text-sm uppercase tracking-widest">
                Home
              </Link>
              <Link href="/work" className="block text-gray-400 hover:text-white text-sm uppercase tracking-widest">
                Work
              </Link>
              <Link href="/about" className="block text-gray-400 hover:text-white text-sm uppercase tracking-widest">
                About
              </Link>
              <Link href="/volunteer" className="block text-gray-400 hover:text-white text-sm uppercase tracking-widest">
                Volunteer
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}