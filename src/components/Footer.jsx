import { useEffect, useRef } from 'react'
import { gsap } from '../gsapSetup.js'
import Icon from './Icons.jsx'
import { navLinks, profile } from '../data/content.js'

export default function Footer() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.footer-name span', {
        yPercent: 100,
        duration: 1,
        stagger: 0.03,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.footer-name', start: 'top 95%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <footer className="footer" ref={ref}>
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-lead">Have a project in mind?</p>
            <a className="footer-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <a href="#top" className="icon-btn to-top" aria-label="Back to top"><Icon name="arrowUp" /></a>
        </div>

        <div className="footer-cols">
          <nav aria-label="Footer navigation">
            <p className="mono">Sitemap</p>
            {navLinks.map((l) => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
            <a href="#certifications">Certifications</a>
          </nav>
          <div>
            <p className="mono">Elsewhere</p>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
          <div>
            <p className="mono">Built with</p>
            <span>React · Vite · GSAP · Framer Motion</span>
            <span>Neon Postgres · Resend · Vercel</span>
          </div>
        </div>

        <p className="footer-name" aria-hidden="true">
          {'FAJARDO'.split('').map((ch, i) => <span key={i}>{ch}</span>)}
        </p>

        <div className="footer-bottom mono">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.motto}</span>
        </div>
      </div>
    </footer>
  )
}
