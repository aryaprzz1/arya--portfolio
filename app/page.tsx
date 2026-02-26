'use client'

import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import About from '@/components/about'
import Projects from '@/components/projects'
import Experience from '@/components/experience'
import Skills from '@/components/skills'
import Contact from '@/components/contact'

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      
      <main className="max-w-5xl mx-auto px-4 lg:px-8">
        <section id="home" className="min-h-screen flex items-center justify-center py-20">
          <Hero />
        </section>

        {/* <section id="about" className="min-h-screen flex items-center py-20">
          <div className="w-full">
            <About />
          </div>
        </section> */}

        <section id="experience" className="min-h-screen flex items-center py-20">
          <div className="w-full">
            <Experience />
          </div>
        </section>

        <section id="projects" className="min-h-screen flex items-center py-20">
          <div className="w-full">
            <Projects />
          </div>
        </section>

        <section id="skills" className="min-h-screen flex items-center py-20">
          <div className="w-full">
            <Skills />
          </div>
        </section>

        <section id="about-repeat" className="min-h-screen flex items-center py-20">
          <div className="w-full">
            <About />
          </div>
        </section>

        <section id="contact" className="min-h-screen flex items-center py-20">
          <div className="w-full">
            <Contact />
          </div>
        </section>
      </main>
    </div>
  )
}
