import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import SectionHeader from '@/components/SectionHeader'
import FeaturedWorkCard from '@/components/FeaturedWorkCard'
import AboutPreview from '@/components/AboutPreview'
import SupportSection from '@/components/SupportSection'
import Footer from '@/components/Footer'

const featuredProjects = [
  {
    title: 'Father How Have You Been',
    category: 'Film',
    year: '2026',
    description: 'A personal cinematic story exploring memory, family, grief, and the quiet emotions left behind after loss.',
    image: '/father.jpg',
    slug: 'father-how-have-you-been'
  },
  {
    title: 'Still Here',
    category: 'Film',
    year: '2026',
    description: 'A reflective visual piece about presence, identity, and the feeling of remaining strong even through silence.',
    image: '/still-here.JPG',
    slug: 'still-here'
  },
  {
    title: 'Dragonfly at Angkor',
    category: 'Photography',
    year: '2026',
    description: 'A close-up nature shot capturing a dragonfly resting on the grass, with the soft silhouette of Angkor Wat glowing in the background.',
    image: '/IMG_2618.JPG',
    slug: 'dragonfly-at-angkor'
  },
  {
    title: 'Morning Light at Angkor Wat',
    category: 'Photography',
    year: '2026',
    description: 'A peaceful morning view of Angkor Wat, where warm golden light, temple towers, and soft shadows create a calm and timeless atmosphere.',
    image: '/IMG_2631.JPG',
    slug: 'morning-light-at-angkor-wat'
  },
  {
    title: 'Hidden Green Reflection',
    category: 'Photography',
    year: '2026',
    description: 'A quiet lakeside scene framed by lush greenery, sunlight, and reflection, revealing the peaceful natural beauty of Siem Reap.',
    image: '/IMG_2647.JPG',
    slug: 'hidden-green-reflection'
  },
  {
    title: 'Sunset on the Water',
    category: 'Photography',
    year: '2026',
    description: 'A dramatic sunset over the water, with warm orange reflections and distant silhouettes creating a cinematic travel moment.',
    image: '/IMG_2777.JPG',
    slug: 'sunset-on-the-water'
  },
  {
    title: 'Palm Walkway',
    category: 'Photography',
    year: '2026',
    description: 'A sunlit pathway lined with tall palm trees, leading into the historic and serene landscape of Siem Reap.',
    image: '/IMG_2651.JPG',
    slug: 'palm-walkway'
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Navbar />
      <HeroSection />

      <section className="py-20 bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Featured Work"
            subtitle="A glimpse into my latest creative projects and visual stories"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <FeaturedWorkCard key={project.slug} {...project} />
            ))}
          </div>
        </div>
      </section>

      <AboutPreview />
      <SupportSection />
      <Footer />
    </div>
  )
}