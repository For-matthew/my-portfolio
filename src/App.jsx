import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from './gsapSetup.js'
import Preloader from './components/Preloader.jsx'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Journey from './components/Journey.jsx'
import Certifications from './components/Certifications.jsx'
import NfcCard from './components/NfcCard.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  const handleLoaded = useCallback(() => setReady(true), [])

  // Images change section heights as they load, so re-measure scroll animations.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <>
      {!ready && <Preloader onDone={handleLoaded} />}
      <Cursor />
      <Nav />
      <main id="main">
        <Hero ready={ready} />
        <Marquee />
        <About />
        <div className="green-zone">
          <Services />
          <Process />
        </div>
        <Projects />
        <Skills />
        <Journey />
        <Certifications />
        <NfcCard />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
