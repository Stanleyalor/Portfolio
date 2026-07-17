'use client'

import { useEffect, useRef, useState } from 'react'
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiVuedotjs,
  SiSvelte,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiDocker,
  // SiAmazonaws,
  SiVercel,
  SiGithub,
  SiFigma,
  SiFramer,
  SiThreedotjs,
  SiGreensock,
} from 'react-icons/si'


const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Vue.js', icon: SiVuedotjs },
      { name: 'Svelte', icon: SiSvelte },
    ],
    level: 95,
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'SQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'PostgreSQL', icon: SiPostgresql },
    ],
    level: 85,
  },
  {
    category: 'Tools & Platforms',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'CI/CD', icon: SiGithub },
      { name: 'Vercel', icon: SiVercel },
      { name: 'GitHub', icon: SiGithub },
    ],
    level: 90,
  },
  {
    category: 'Design & Animation',
    skills: [
      { name: 'Figma', icon: SiFigma },
      { name: 'Framer Motion', icon: SiFramer },
      { name: 'Three.js', icon: SiThreedotjs },
      { name: 'UI/UX', icon: SiFigma },
    ],
    level: 88,
  },
]


export function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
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
    <section id="skills" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 relative bg-surface/30">

      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          <h2 className="text-4xl sm:text-5xl font-bold mb-4">

            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Skills
            </span> & Expertise

          </h2>


          <p className="text-foreground/60 text-lg max-w-2xl">
            A comprehensive toolkit of technologies and skills I use to build exceptional digital experiences.
          </p>

        </div>



        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


          {skillCategories.map((category, index) => (

            <div
              key={category.category}
              className={`group relative transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >


              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />



              <div className="relative bg-surface border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300">


                {/* Category header */}
                <div className="flex items-center justify-between mb-6">

                  <h3 className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {category.category}
                  </h3>


                  <div className="text-right">

                    <div className="text-3xl font-bold text-primary">
                      {category.level}%
                    </div>

                    <div className="text-xs text-foreground/50">
                      Proficiency
                    </div>

                  </div>

                </div>

                {/* Progress bar */}
                <div className="h-2 bg-surface-hover rounded-full overflow-hidden mb-6">

                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: isVisible ? `${category.level}%` : '0%',
                    }}
                  />

                </div>

                {/* Skills list with icons */}
                <div className="flex flex-wrap gap-3">

                  {category.skills.map((skill) => {

                    const Icon = skill.icon

                    return (

                      <span
                        key={skill.name}
                        className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 text-primary text-sm font-medium rounded-lg group-hover:bg-primary/20 group-hover:border-primary/50 transition-all duration-300 hover:scale-105"
                      >

                        <Icon size={18} />

                        {skill.name}

                      </span>

                    )

                  })}

                </div>


              </div>

            </div>

          ))}


        </div>  

      </div>

    </section>
  )
}