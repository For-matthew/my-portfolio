import { useEffect, useRef } from 'react'
import { gsap } from '../gsapSetup.js'

// Full-screen intro: logo pops in, counter runs 0 → 100, then the panel slides up.
export default function Preloader({ onDone }) {
  const rootRef = useRef(null)
  const countRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onDone()
      return
    }

    document.documentElement.classList.add('is-loading')
    const counter = { value: 0 }

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          onComplete: () => {
            document.documentElement.classList.remove('is-loading')
            onDone()
          },
        })
        .from('.pl-logo', { scale: 0.6, opacity: 0, rotate: -12, duration: 0.6, ease: 'back.out(1.8)' })
        .from('.pl-name span', { yPercent: 110, duration: 0.6, stagger: 0.04, ease: 'power3.out' }, '<0.1')
        .to(counter, {
          value: 100,
          duration: 1.2,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (countRef.current) countRef.current.textContent = Math.round(counter.value)
          },
        }, 0)
        .to('.pl-bar span', { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, 0)
        .to('.pl-inner', { y: -40, opacity: 0, duration: 0.4, ease: 'power2.in' })
        .to(rootRef.current, { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, '-=0.15')
    }, rootRef)

    return () => {
      ctx.revert()
      document.documentElement.classList.remove('is-loading')
    }
  }, [onDone])

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="pl-inner">
        <img className="pl-logo" src="/mf-logo.svg" alt="" width="88" height="88" />
        <div className="pl-name">
          {'MATTHEW FAJARDO'.split('').map((ch, i) => (
            <span key={i}>{ch === ' ' ? ' ' : ch}</span>
          ))}
        </div>
        <div className="pl-bar"><span /></div>
        <div className="pl-count mono"><span ref={countRef}>0</span>%</div>
      </div>
    </div>
  )
}
