import { useEffect, useRef } from 'react'
import { gsap } from '../gsapSetup.js'
import SectionHead from './SectionHead.jsx'
import SpotlightCard from './SpotlightCard.jsx'
import Icon from './Icons.jsx'
import { services } from '../data/content.js'

export default function Services() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 80,
        opacity: 0,
        rotateX: -12,
        duration: 1,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.services-grid', start: 'top 82%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" className="section on-green" ref={rootRef}>
      <div className="wrap">
        <SectionHead index="02" kicker="Services" title="What I can build for you.">
          <p>From a simple landing page to a full web app with a database, I handle the whole build so you can focus on your goals.</p>
        </SectionHead>

        <div className="services-grid">
          {services.map((service, i) => (
            <SpotlightCard key={service.title} className="service-card">
              <div className="service-top">
                <span className="service-icon"><Icon name={service.icon} size={26} /></span>
                <span className="service-num mono">0{i + 1}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ul>
                {service.points.map((point) => (
                  <li key={point}><Icon name="check" size={14} strokeWidth={2.4} /> {point}</li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
