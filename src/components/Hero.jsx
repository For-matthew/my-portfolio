import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../gsapSetup.js'
import Magnetic from './Magnetic.jsx'
import Icon from './Icons.jsx'
import { profile } from '../data/content.js'

const rotatingWords = ['websites', 'web apps', 'learning games', 'APIs']
const chips = [
  { label: 'React', className: 'chip-1', depth: 46 },
  { label: 'Node.js', className: 'chip-2', depth: 30 },
  { label: 'GSAP', className: 'chip-3', depth: 56 },
  { label: 'PostgreSQL', className: 'chip-4', depth: 36 },
]

function SplitWord({ text, className = '' }) {
  return (
    <span className={`hero-word ${className}`}>
      {text.split('').map((ch, i) => (
        <span className="hero-char" key={i}>{ch}</span>
      ))}
    </span>
  )
}

// Cycles through words with a slide-up swap.
function Rotator({ words }) {
  const [index, setIndex] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const id = setInterval(() => {
      gsap.to(ref.current, {
        yPercent: -100,
        opacity: 0,
        duration: 0.35,
        ease: 'power2.in',
        onComplete: () => {
          setIndex((i) => (i + 1) % words.length)
          gsap.fromTo(ref.current, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' })
        },
      })
    }, 2400)
    return () => clearInterval(id)
  }, [words.length])

  return (
    <span className="rotator">
      <span ref={ref} className="rotator-word">{words[index]}</span>
    </span>
  )
}

export default function Hero({ ready }) {
  const rootRef = useRef(null)
  const visualRef = useRef(null)
  const cardRef = useRef(null)
  const tilt = useRef(null)

  // Hide intro elements before the first paint so nothing flashes under the preloader.
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.set('.hero-char', { yPercent: 115 })
      gsap.set('.hero-fade', { y: 24, opacity: 0 })
      gsap.set('.photo-card', { clipPath: 'inset(100% 0% 0% 0% round 28px)' })
      gsap.set('.float-chip', { scale: 0, opacity: 0 })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  // Intro timeline, played once the preloader has finished.
  useEffect(() => {
    if (!ready) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .to('.hero-char', { yPercent: 0, duration: 1, stagger: 0.035 })
        .to('.photo-card', { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.2, ease: 'expo.inOut' }, 0.1)
        .from('.photo-card img', { scale: 1.3, duration: 1.4, ease: 'expo.out' }, 0.3)
        .to('.hero-fade', { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 }, 0.4)
        .to('.float-chip', { scale: 1, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'back.out(2)' }, 0.9)

      // Scroll away: copy drifts up, photo drifts down.
      gsap.to('.hero-copy', {
        yPercent: -12,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-visual', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [ready])

  // 3D tilt + glare + parallax chips that follow the pointer.
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const card = cardRef.current
    const chipsEls = visualRef.current.querySelectorAll('.float-chip')
    tilt.current = {
      rx: gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3' }),
      ry: gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3' }),
      chips: [...chipsEls].map((el) => ({
        depth: Number(el.dataset.depth),
        x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
        y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3' }),
      })),
    }
  }, [])

  const handleMove = (e) => {
    if (!tilt.current) return
    const rect = visualRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    tilt.current.ry(px * 16)
    tilt.current.rx(-py * 16)
    tilt.current.chips.forEach((c) => {
      c.x(px * c.depth)
      c.y(py * c.depth)
    })
    cardRef.current.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
    cardRef.current.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
  }

  const handleLeave = () => {
    if (!tilt.current) return
    tilt.current.rx(0)
    tilt.current.ry(0)
    tilt.current.chips.forEach((c) => {
      c.x(0)
      c.y(0)
    })
  }

  return (
    <section id="top" className="hero" ref={rootRef} aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="blob blob-a" />
        <div className="blob blob-b" />
      </div>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow hero-fade">
            <span className="status-dot" /> Available for work · {profile.location}
          </p>

          <h1 className="hero-title" aria-label={profile.name}>
            <span className="hero-line" aria-hidden="true"><SplitWord text="Matthew" /></span>
            <span className="hero-line" aria-hidden="true"><SplitWord text="Fajardo" className="is-outline" /></span>
          </h1>

          <p className="hero-role hero-fade">
            <strong>{profile.role}</strong> who designs and builds <Rotator words={rotatingWords} />
            <br className="hide-sm" /> people actually enjoy using: from the interface to the API.
          </p>

          <div className="hero-ctas hero-fade">
            <Magnetic as="a" href="#work" className="btn btn-primary" strength={20}>
              View my work <Icon name="arrow" size={18} />
            </Magnetic>
            <Magnetic as="a" href="#contact" className="btn btn-ghost" strength={20}>
              Get in touch
            </Magnetic>
          </div>

          <ul className="hero-meta hero-fade">
            <li><span className="mono">Focus</span>Web Development</li>
            <li><span className="mono">Degree</span>BS Information Systems</li>
            <li><span className="mono">Stack</span>React · Node · SQL</li>
          </ul>
        </div>

        <div className="hero-visual" ref={visualRef} onPointerMove={handleMove} onPointerLeave={handleLeave}>
          <div className="orbit" aria-hidden="true"><span /></div>
          <div className="photo-card" ref={cardRef}>
            <img src="/images/profile-toga.png" alt="Portrait of Matthew Fajardo" fetchpriority="high" />
            <div className="photo-glare" aria-hidden="true" />
            <div className="photo-tag mono">{profile.motto}</div>
          </div>
          {chips.map((chip) => (
            <span key={chip.label} className={`float-chip ${chip.className}`} data-depth={chip.depth} aria-hidden="true">
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      <a href="#about" className="scroll-cue mono" aria-label="Scroll to About">
        <span className="scroll-cue-line" /> Scroll
      </a>
    </section>
  )
}
