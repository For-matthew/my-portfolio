import { useEffect, useRef } from 'react'
import { gsap } from '../gsapSetup.js'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'

const statement =
  'I turn ideas into fast, accessible websites and web apps: designing the interface, writing the code, and wiring up the backend that powers it.'

const facts = [
  ['Role', 'Web Developer'],
  ['Based in', 'Las Piñas City, PH'],
  ['Languages', 'English, Filipino'],
  ['Status', 'Open to work'],
]

export default function About() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      // Words light up one by one as the statement scrolls through the screen.
      gsap.fromTo(
        '.statement-word',
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.about-statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
      // Portrait slowly zooms out while in view.
      gsap.fromTo(
        '.about-portrait img',
        { scale: 1.18, yPercent: -4 },
        { scale: 1, yPercent: 4, ease: 'none', scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="section" ref={rootRef}>
      <div className="wrap">
        <SectionHead index="01" kicker="About me" title="Hello, I'm Matthew." />

        <div className="about-grid">
          <Reveal className="about-portrait-col">
            <div className="about-portrait">
              <img src="/images/profile-barong.png" alt="Matthew Fajardo in a barong" loading="lazy" />
            </div>
            <div className="about-sticker mono" aria-hidden="true">
              <span>BS</span> Information Systems
            </div>
          </Reveal>

          <div className="about-copy">
            <p className="about-statement">
              {statement.split(' ').map((word, i) => (
                <span className="statement-word" key={i}>{word} </span>
              ))}
            </p>

            <Reveal className="about-text">
              <p>
                I'm an Information Systems graduate with hands-on internship experience building and
                maintaining live company websites, automating manual workflows with Google Apps Script,
                and supporting teams across departments.
              </p>
              <p>
                Outside work, I volunteer by building bilingual learning games for kids in our church's
                Children's Worship Service (CWS). I'm a quick learner who cares about clean code, good UX,
                and shipping work that people actually use.
              </p>
            </Reveal>

            <Reveal className="about-facts" delay={0.1}>
              {facts.map(([label, value]) => (
                <div key={label}>
                  <span className="mono">{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
