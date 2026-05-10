import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import ProjectHero from '@/components/ProjectHero'
import RelatedProjects from '@/components/RelatedProjects'
import Footer from '@/components/Footer'
import Image from 'next/image'

// Mock data - replace with actual data fetching
const projects = {
  'father-how-have-you-been': {
    title: 'Father how have you been',
    category: 'Films',
    year: '2026',
    image: '/father.jpg',
    overview: 'A deeply moving documentary based on a true story about family, love, and reconnection. This film explores the profound relationships between father and child, capturing intimate moments and genuine emotions.',
    story: 'Through candid cinematography and authentic dialogue, "Father, how have you been?" tells the story of reconnection and reflection. The film examines what it means to truly know our parents, the passage of time, and the weight of unspoken words. It\'s a meditation on love, absence, and the power of asking the right questions.',
    role: 'Director & Filmmaker',
    tools: ['Sony zv-e10 II', 'iPhone 14 Pro Max'],
    gallery: [
      { src: '/father.jpg', description: 'A touching portrait capturing the film’s emotional core.' }
    ],
    watchUrl: 'https://www.instagram.com/reel/DU8JaxdiWeI/?igsh=aHNscXNvemU4cGho',
    credits: 'Director & Filmmaker: Bobo and Tentey | Production: 2026'
  },
  'still-here': {
    title: 'Still Here',
    category: 'Films',
    year: '2026',
    image: '/still-here.JPG',
    overview: 'A compelling true story of resilience and human spirit. This film gives voice to untold stories and celebrates the strength of ordinary people in extraordinary circumstances.',
    story: '"Still Here" captures the essence of persistence. Through powerful visual storytelling, it reveals the quiet strength that exists within people facing life\'s uncertainties. The film is a testament to courage, hope, and the beauty found in simply continuing forward despite the odds.',
    role: 'Director & Filmmaker',
    tools: ['Sony zv-e10 II', 'iPhone 14 Pro Max'],
    gallery: [
      { src: '/still-here.JPG', description: 'A scene highlighting the film’s resilience and quiet strength.' }
    ],
    watchUrl: 'https://www.instagram.com/reel/DVqpkWCidEt/?igsh=MWxyc3doMWhydW9tcA==',
    credits: 'Director & Filmmaker: Bobo and Tentey | Production: 2026'
  },
  'angkor-wat-collection': {
    title: 'Angkor Wat Collection',
    category: 'Photography',
    year: '2025',
    image: '/IMG_2620.JPG',
    overview: 'A cinematic photography series capturing the sacred architecture and atmospheric light of Angkor Wat. Each frame highlights the temple complex in dawn glow, shadowed corridors, and quiet reflections.',
    story: 'The Angkor Wat Collection documents a journey through Cambodia’s iconic temple grounds, focusing on texture, scale, and the quiet moments between tourists and ancient stone. The series celebrates the contrast of history and stillness, with every image offering a new perspective on the sacred site.',
    role: 'Photographer',
    tools: ['Sony a7 IV', '24-70mm lens', 'Natural light'],
    gallery: [
      { src: '/IMG_2620.JPG', description: 'Dawn light spills across the main temple, revealing intricate carvings and the first morning glow.' },
      { src: '/IMG_2618.JPG', description: 'A quiet courtyard framed by massive stone pillars and deep temple shadow.' },
      { src: '/IMG_2625.JPG', description: 'Reflections in the moats mirror the temple spires under a soft blue sky.' },
      { src: '/IMG_2631.JPG', description: 'Ancient bas-reliefs etched in stone, showing the richness of Khmer mythology.' },
      { src: '/IMG_2649.JPG', description: 'A golden sunrise washes over the gallery walkway, creating a warm, serene mood.' },
      { src: '/IMG_2648.JPG',
        description: 'Visitors explore the temple paths, their silhouettes small against towering stone arches.'
      },
      { src: '/IMG_2647.JPG', description: 'A close study of weathered carvings and the moss-covered texture of the temple wall.' },
      { src: '/IMG_2645.JPG', description: 'A sweeping vista of the temple interior with light streaming through ancient windows.' },
      { src: '/IMG_2632 (2).JPG',
        description: 'A dramatic shot of the temple towers reflected in the still water of the surrounding moat.'
      },
      { src: '/IMG_2652.JPG', description: 'A lone tree grows within the temple grounds, symbolizing nature reclaiming history.' },
      { src: '/IMG_2651.JPG', description: 'The story of Angkor through weathered stones and the passage of time captured in soft contrast.' },
      { src: '/IMG_2650.JPG', description: 'Morning mist moves through the temple complex, adding a dreamlike quality to the scene.' },
      { src: '/IMG_2777.JPG', description: 'A final perspective on the sacred site, where light and shadow accentuate the ancient form.' }
    ],
    watchUrl: '#',
    credits: 'Photography Project: Bobo and Tentey | Location: Angkor Wat, Cambodia'
  }
}

const relatedProjects = [
  {
    id: '1',
    title: 'Still Here',
    category: 'Films',
    image: '/still-here.JPG',
    slug: 'still-here'
  },
  {
    id: '2',
    title: 'Father how have you been',
    category: 'Films',
    image: '/father.jpg',
    slug: 'father-how-have-you-been'
  },
  {
    id: '3',
    title: 'Angkor Wat Collection',
    category: 'Photography',
    image: '/IMG_2620.JPG',
    slug: 'angkor-wat-collection'
  }
]

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = projects[slug as keyof typeof projects]

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <Navbar />
      <ProjectHero
        title={project.title}
        category={project.category}
        year={project.year}
        image={project.image}
        overview={project.overview}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-semibold text-soft-white mb-6">The Story</h2>
              <div className="space-y-8">
                {project.gallery.map((item, index) => (
                  <div key={index} className="rounded-lg overflow-hidden shadow-lg bg-dark-card">
                    <div className="w-full max-w-5xl mx-auto bg-black">
                      <img
                        src={item.src}
                        alt={item.description}
                        className="w-full h-auto object-contain"
                      />
                    </div>
                    <p className="px-4 py-4 text-muted-gray text-base leading-relaxed bg-dark-bg/70">
                      {item.description}
                    </p>
                  </div>
                ))}
                <div className="mt-12 space-y-6">
                  <p className="text-muted-gray text-lg leading-relaxed">
                    {project.story}
                  </p>
                  <a
                    href={project.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-warm-beige text-dark-bg px-8 py-4 rounded-full font-semibold text-lg hover:bg-opacity-80 transition-colors shadow-lg"
                  >
                    {project.category === 'Photography' ? 'View the Gallery' : 'Watch the Full Film'}
                  </a>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="sticky top-24">
                <h3 className="text-xl font-semibold text-soft-white mb-6">Project Details</h3>
                <div className="space-y-6 bg-dark-card p-6 rounded-lg">
                  <div>
                    <span className="text-warm-beige font-semibold block mb-2">Director</span>
                    <p className="text-soft-white">{project.role}</p>
                  </div>
                  <div>
                    <span className="text-warm-beige font-semibold block mb-2">Equipment Used</span>
                    <ul className="text-muted-gray mt-1 space-y-1">
                      {project.tools.map((tool, index) => (
                        <li key={index} className="text-sm">• {tool}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="text-warm-beige font-semibold block mb-2">Credits</span>
                    <p className="text-muted-gray text-sm">{project.credits}</p>
                  </div>
                  <a
                    href={project.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-warm-beige text-dark-bg px-6 py-3 rounded-full font-semibold text-center hover:bg-opacity-80 transition-colors mt-4"
                  >
                    {project.category === 'Photography' ? 'View Gallery' : 'Watch on Instagram'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RelatedProjects projects={relatedProjects} />
      <Footer />
    </div>
  )
}