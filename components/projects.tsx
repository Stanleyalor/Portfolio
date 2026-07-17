'use client'

import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'TechCity',
    description:
      'A responsive technology media website built for publishing tech news, articles, and industry updates with a modern user experience.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS, REST API'],
    image: '/techcity.jpeg',
    github: '#',
    live: 'https://www.techcityng.com/',
  },
  {
    id: 2,
    title: 'FreeFoundry',
    description:
      'A modern learning platform that provides free courses, scholarships, job opportunities, and curated educational resources for learners.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind, CSS REST API'],
    image: '/free.jpeg',
    github: '#',
    live: 'https://www.freefoundryhub.com/',
  },
  {
    id: 3,
    title: 'VoltSense',
    description:
      'An intelligent energy management platform designed to monitor power usage, optimize consumption, and provide real-time energy insights.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    image: '/volt.jpeg',
    github: '#',
    live: '#',
  },
  {
    id: 4,
    title: 'Movix',
    description:
      'A responsive movie streaming companion that consumes a movie API to display trending movies, TV shows, ratings, cast details, and trailers.',
    tags: ['React', 'IMDB API', 'TypeScript', 'Node.js'],
    image: '/mv.jpeg',
    github: '#',
    live: 'https://vic-movie-frontend.vercel.app/',
  },
  {
    id: 5,
    title: 'Drug Detection Platform',
    description: 'A platform for detecting and analyzing drug interactions using advanced algorithms.',
    tags: ['React', 'Express.js', 'TypeScript', 'DrugApi',],
    image: '/Drug.jpeg',
    github: '#',
    live: 'https://ibrahimjamiu.vercel.app/',
  },

  {
    id: 6,
    title: 'GPT-3',
    description: 'Feature-rich social platform with messaging, notifications, user profiles, and content feeds.',
    tags: ['Next.Js', 'Tailwind CSS', 'JavaScript'],
    image: 'gt.jpeg',
    github: '#',
    live: '/gipt-3.netlify.app',
  },
]

export function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl">
            A selection of my best work showcasing my skills and approach to solving complex problems.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative bg-surface rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 cursor-pointer transform hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              {/* Image container */}
              <div className="relative h-48 overflow-hidden bg-surface-hover">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-foreground/60 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-surface-hover hover:bg-primary/20 text-foreground hover:text-primary rounded-lg transition-all duration-300"
                  >
                    <span className="text-sm">📦 Code</span>
                  </a>
                  <a
                    href={project.live}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary/20 hover:bg-primary text-primary hover:text-primary-foreground rounded-lg transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm">Live</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
