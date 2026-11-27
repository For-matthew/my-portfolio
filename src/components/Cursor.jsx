import { useEffect, useRef } from 'react'
import { gsap } from '../gsapSetup.js'

// A soft ring that trails the mouse and grows over links and buttons.
// Only runs on devices with a real mouse; the normal cursor stays visible.
export default function Cursor() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduce) return

    const ring = ringRef.current
    const dot = dotRef.current
    document.documentElement.classList.add('has-cursor')

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' })
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' })

    const onMove = (e) => {
      ringX(e.clientX)
      ringY(e.clientY)
      dotX(e.clientX)
      dotY(e.clientY)
      ring.classList.add('is-visible')
      dot.classList.add('is-visible')
    }

    const onOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor], input, textarea, label')
      const label = target?.getAttribute('data-cursor') || ''
      ring.classList.toggle('is-hover', Boolean(target))
      ring.classList.toggle('has-label', Boolean(label))
      labelRef.current.textContent = label
    }

    const onLeave = () => {
      ring.classList.remove('is-visible')
      dot.classList.remove('is-visible')
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <span ref={labelRef} />
      </div>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  )
}
