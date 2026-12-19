import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import WhyHireMe from './components/WhyHireMe.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Hackathons from './components/Hackathons.jsx'
import Publications from './components/Publications.jsx'
import Skills from './components/Skills.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-canvas font-body text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-violet focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Hackathons />
        <Experience />
        <WhyHireMe />
        <Skills />
        <About />
        <Publications />
      </main>
      <Footer />
    </div>
  )
}