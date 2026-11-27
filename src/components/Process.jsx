import { useEffect, useRef } from 'react'
import { gsap } from '../gsapSetup.js'
import SectionHead from './SectionHead.jsx'
import { process } from '../data/content.js'

export default function Process() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      // The connecting line fills as you scroll; each step lights up when the line reaches it.
      mm.add('(min-width: 900px)', () => {
        gsap.fromTo('.process-line span', { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.process-steps', start: 'top 75%', end: 'bottom 55%', scrub: true },
        })
      })
      mm.add('(max-width: 899px)', () => {
        gsap.fromTo('.process-line span', { scaleY: 0 }, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.process-steps', start: 'top 70%', end: 'bottom 60%', scrub: true },
        })
      })
      gsap.utils.toArray('.process-step').forEach((step) => {
        gsap.from(step, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: step, start: 'top 85%', toggleClass: { targets: step, className: 'is-lit' } },
        })
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" className="section on-green process-section" ref={rootRef}>
      <div className="wrap">
        <SectionHead index="03" kicker="How I work" title="A simple, clear process." />

        <div className="process-steps">
          <div className="process-line" aria-hidden="true"><span /></div>
          {process.map((item) => (
            <article className="process-step" key={item.step}>
              <span className="process-dot" aria-hidden="true" />
              <span className="process-num">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
