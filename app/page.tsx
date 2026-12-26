import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'

/** Single-page portfolio. Each section owns its layout and data; this sets the order. */
export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-4 sm:px-8">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-2 px-4 pb-10 pt-16 sm:px-8">
        <span>© {new Date().getFullYear()} Al-Taimee Hassan</span>
        <a className="text-link" href="https://github.com/altaimeh/portfolio">Source code for this site</a>
      </footer>
    </>
  )
}
