import { site } from './content/site.js'
import Nav from './components/Nav.jsx'
import Hero from './sections/Hero.jsx'
import Glance from './sections/Glance.jsx'
import Projects from './sections/Projects.jsx'
import CaseStudies from './sections/CaseStudies.jsx'
import Experience from './sections/Experience.jsx'
import Built from './sections/Built.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import VisitReport from './sections/VisitReport.jsx'
import Contact from './sections/Contact.jsx'

// Page order follows docs/DESIGN.md.
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        {site.labels.skipToContent}
      </a>
      <Nav />
      <Hero />
      <main id="main" tabIndex={-1}>
        <Glance />
        <Experience />
        <Projects />
        <CaseStudies />
        <Built />
        <About />
        <Skills />
        <VisitReport />
        <Contact />
      </main>
    </>
  )
}
