import { useEffect, useRef } from 'react'
import { gsap } from '../gsapSetup.js'
import SectionHead from './SectionHead.jsx'
import { journey } from '../data/content.js'

export default function Journey() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      // The timeline rail draws itself as you scroll.
      gsap.fromTo('.timeline-rail span', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 65%', scrub: true },
      })
      gsap.utils.toArray('.timeline-item').forEach((item) => {
        gsap.from(item.querySelector('.timeline-card'), {
          x: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 80%', toggleClass: { targets: item, className: 'is-lit' } },
        })
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="journey" className="section" ref={rootRef}>
      <div className="wrap">
        <SectionHead index="06" kicker="Experience & education" title="My journey so far." />

        <div className="timeline">
          <div className="timeline-rail" aria-hidden="true"><span /></div>
          <ol className="timeline-list">
          {journey.map((entry) => (
            <li className="timeline-item" key={entry.title}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-when">
                <span className="mono">{entry.type}</span>
                <strong>{entry.period}</strong>
              </div>
              <article className="timeline-card">
                <h3>{entry.title}</h3>
                <p className="timeline-org">{entry.org}</p>
                <ul>
                  {entry.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <ul className="chip-list">
                  {entry.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
