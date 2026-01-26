"use client"

import Hero from "@/components/Hero"
import AboutMe from "@/components/AboutMe"
import Experience from "@/components/Experience"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Testimonials from "@/components/Testimonials"
import Contact from "@/components/Contact"

export default function Home() {
  return (
    <div className="flex flex-col">
      <section id="hero" className="h-auto flex items-center">
        <Hero />
      </section>

      <section id="about">
        <AboutMe />
      </section>

      <section id="experience">
        <Experience />
      </section>


      <section id="skills">
        <Skills />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  )
}
