import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { Skills } from '@/components/skills'
// import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import Contact from '@/components/contact'

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="bg-background text-foreground">
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
