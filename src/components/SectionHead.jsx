import { useEffect, useRef } from 'react'
import { gsap } from '../gsapSetup.js'

// Section heading: small kicker, big title whose words rise into view, optional intro text.
export default function SectionHead({ kicker, title, index, children, align = 'left' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%' } })
      tl.from('.sh-kicker', { y: 16, opacity: 0, duration: 0.6, ease: 'power3.out' })
        .from('.sh-word > span', { yPercent: 110, rotate: 4, duration: 0.9, stagger: 0.06, ease: 'power4.out' }, '<0.05')
        .from('.sh-desc', { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out' }, '<0.25')
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div className={`section-head is-${align}`} ref={ref}>
      <p className="sh-kicker mono">
        {index && <span className="sh-index">{index}</span>}
        {kicker}
      </p>
      <h2 className="sh-title" aria-label={title}>
        {title.split(' ').map((word, i) => (
          <span className="sh-word" key={i} aria-hidden="true">
            <span>{word}</span>
          </span>
        ))}
      </h2>
      {children && <div className="sh-desc">{children}</div>}
    </div>
  )
}
