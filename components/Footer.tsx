import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-black py-16 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl tracking-widest uppercase font-medium text-white mb-6">Tentey</h3>
            <p className="text-gray-400 mb-2 font-light tracking-wide uppercase text-sm">
              Photographer • Videographer • Filmmaker
            </p>
            <p className="text-gray-500 font-light">
              Capturing stories through motion, light, and feeling.
            </p>
          </div>
          <div>
            <h4 className="text-sm tracking-widest uppercase font-medium text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/work" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider font-light">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider font-light">
                  About
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider font-light">
                  Volunteer
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm tracking-widest uppercase font-medium text-white mb-6">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a href="https://www.instagram.com/just_dowhat.ilove?igsh=MWM3NW84YjZzYXFrcQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider font-light">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=cponhvorntey@gmail.com&su=Volunteer%20Collaboration&body=Hello%20Tentey%2C%20I%20am%20interested%20in%20volunteering%20with%20you." className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider font-light">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm font-light">
            © 2026 Tentey. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
