import Navbar from '@/components/Navbar'
import SectionHeader from '@/components/SectionHeader'
import PortfolioGrid from '@/components/PortfolioGrid'
import Footer from '@/components/Footer'

export default function Work() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Navbar />
      <main className="pt-16">
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="My Work"
              subtitle="Explore my portfolio of photography, videography, and filmmaking projects"
            />
            <PortfolioGrid />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}