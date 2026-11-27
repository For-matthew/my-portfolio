import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../gsapSetup.js'
import SectionHead from './SectionHead.jsx'
import SpotlightCard from './SpotlightCard.jsx'
import { SkillIcon } from '../skillIcons.jsx'
import { skillGroups } from '../data/content.js'

export default function Skills() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.set('.skill-group', { y: 60, opacity: 0 })
      ScrollTrigger.batch('.skill-group', {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' })
          batch.forEach((group, i) => {
            gsap.from(group.querySelectorAll('.skill-tile'), {
              scale: 0.6,
              opacity: 0,
              duration: 0.5,
              stagger: 0.04,
              delay: 0.25 + i * 0.1,
              ease: 'back.out(2)',
            })
          })
        },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" className="section" ref={rootRef}>
      <div className="wrap">
        <SectionHead index="05" kicker="Toolbox" title="Skills & tools.">
          <p>The languages, frameworks, and tools I use to take a project from design to deployment.</p>
        </SectionHead>

        <div className="skills-grid">
          {skillGroups.map((group, gi) => (
            <SpotlightCard key={group.title} className={`skill-group sg-${gi + 1}`}>
              <div className="skill-group-head">
                <h3>{group.title}</h3>
                <span className="mono">{String(group.items.length).padStart(2, '0')}</span>
              </div>
              <ul className="skill-tiles">
                {group.items.map(([name, mark, slug]) => (
                  <li key={name} className="skill-tile">
                    <span className="skill-mark" aria-hidden="true">
                      {slug ? <SkillIcon slug={slug} className="skill-svg" /> : mark}
                    </span>
                    <span className="skill-name">{name}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
