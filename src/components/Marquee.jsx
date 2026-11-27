import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../gsapSetup.js'
import { marqueeWords } from '../data/content.js'

// Endless ticker that speeds up with scroll velocity and flips with scroll direction.
export default function Marquee() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.marquee-track').map((track, i) => {
        const tween = gsap.to(track, { xPercent: -50, repeat: -1, duration: 38, ease: 'none' })
        tween.totalTime(tween.duration() * 500) // start far along so reversing never hits the beginning
        return { tween, dir: i === 0 ? 1 : -1 }
      })
      rows.forEach((r) => r.tween.timeScale(r.dir))

      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 5, 1 + Math.abs(self.getVelocity()) / 400)
          rows.forEach((r) => {
            const dir = r.dir * self.direction
            gsap.to(r.tween, { timeScale: dir * boost, duration: 0.2, overwrite: true })
            gsap.to(r.tween, { timeScale: dir, duration: 1, delay: 0.25 })
          })
        },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const row = [...marqueeWords, ...marqueeWords]

  return (
    <div className="marquee" ref={rootRef} aria-hidden="true">
      <div className="marquee-row">
        <div className="marquee-track">
          {row.map((word, i) => (
            <span key={i} className="marquee-item">{word}<i>✦</i></span>
          ))}
        </div>
      </div>
      <div className="marquee-row is-alt">
        <div className="marquee-track">
          {row.map((word, i) => (
            <span key={i} className="marquee-item">{word}<i>✦</i></span>
          ))}
        </div>
      </div>
    </div>
  )
}
