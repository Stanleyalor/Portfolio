'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Download } from "lucide-react";

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-40" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/15 rounded-full mix-blend-screen blur-3xl opacity-30 animate-float" />
      <div className="absolute -bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full mix-blend-screen blur-3xl opacity-20 animate-float" style={{ animationDelay: '1.5s' }} />

      {/* Main content grid */}
      <div className="relative z-10 w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Text content */}
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium text-primary transition-all duration-700 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Available for Projects
            </div>

            {/* Main heading */}
            <h1 className={`text-5xl sm:text-6xl lg:text-6xl font-bold text-foreground mb-6 leading-tight transition-all duration-1000 delay-100 ${isLoaded ? 'animate-fade-in-up opacity-100' : 'opacity-0'
              }`}>
              Hey, I&apos;m  <br /> <span className="bg-gradient-to-r from-primary via-primary to-primary/70 bg-clip-text text-transparent">Stanley Alor</span>
            </h1>

            {/* Subtitle */}
            <p className={`text-lg sm:text-xl text-foreground/70 mb-8 leading-relaxed transition-all duration-1000 delay-200 ${isLoaded ? 'animate-fade-in-up opacity-100' : 'opacity-0'
              }`}>
              I’m a Frontend Developer specializing in React, Next.js, and TypeScript. I build scalable, high-performance web applications with clean architecture and thoughtful user experiences.
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-400 ${isLoaded ? 'animate-fade-in-up opacity-100' : 'opacity-0'
                }`}
            >
              <a
                href="#projects"
                className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 hover:scale-105 text-center"
              >
                View My Work
              </a>

              <a
                href="/StanleyAlorCv.pdf"
                download
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all duration-300 hover:scale-105"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Right: Portrait image */}
          <div className={`relative flex justify-center transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}>
            {/* Decorative frame elements */}
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 to-accent/20 rounded-2xl blur-2xl opacity-40 animate-float" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300" />

            {/* Main image with frame */}
            <div className="relative z-10 w-full max-w-sm">
              <div className="relative aspect-square rounded-xl overflow-hidden border-2 border-primary/30 hover:border-primary/60 transition-colors duration-300 shadow-2xl">
                <Image
                  src="/photo.png"
                  alt="Professional headshot"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Floating elements around image */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-primary/20 rounded-lg blur-xl opacity-60 animate-float" style={{ animationDelay: '0.5s' }} />
              <div className="absolute -bottom-8 -left-4 w-24 h-24 bg-accent/15 rounded-full blur-2xl opacity-40 animate-float" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-foreground/50">Scroll to explore</span>
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
