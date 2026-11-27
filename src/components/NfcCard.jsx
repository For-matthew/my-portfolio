import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from '../gsapSetup.js'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icons.jsx'
import { nfc, profile } from '../data/content.js'

// Builds a contact file (.vcf) that phones can import with one tap.
function downloadVCard() {
  const [first, ...rest] = profile.fullName.split(' ')
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${profile.fullName.split(' ').slice(-1)[0]};${[first, ...rest.slice(0, -1)].join(' ')};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
    `TEL;TYPE=CELL:${profile.phoneHref.replace('tel:', '')}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `URL:${profile.site}`,
    `ADR;TYPE=HOME:;;;${profile.location};;;`,
    'END:VCARD',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([vcard], { type: 'text/vcard' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'Matthew-Fajardo.vcf' })
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function NfcCard() {
  const [flipped, setFlipped] = useState(false)
  const [finish, setFinish] = useState(nfc.finishes[0])
  const stageRef = useRef(null)
  const tiltRef = useRef(null)
  const quick = useRef(null)

  // Gentle idle float + pointer tilt.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.to('.nfc-float', { y: -14, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.from('.nfc-enter', {
        rotateY: -35,
        rotateX: 20,
        y: 80,
        opacity: 0,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: stageRef.current, start: 'top 80%' },
      })
    }, stageRef)
    if (window.matchMedia('(pointer: fine)').matches) {
      quick.current = {
        rx: gsap.quickTo(tiltRef.current, 'rotationX', { duration: 0.7, ease: 'power3' }),
        ry: gsap.quickTo(tiltRef.current, 'rotationY', { duration: 0.7, ease: 'power3' }),
      }
    }
    return () => ctx.revert()
  }, [])

  const handleMove = (e) => {
    if (!quick.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    quick.current.ry(px * 22)
    quick.current.rx(-py * 18)
    stageRef.current.style.setProperty('--sheen', `${(px + 0.5) * 100}%`)
  }
  const handleLeave = () => {
    quick.current?.rx(0)
    quick.current?.ry(0)
  }

  const chooseFinish = (f) => {
    setFinish(f)
    setFlipped(true)
  }

  return (
    <section id="card" className="section nfc-section">
      <div className="wrap nfc-grid">
        <div className="nfc-copy">
          <SectionHead index="08" kicker="NFC smart card" title="Tap. Connect. Done.">
            <p>
              My digital business card. Tap it on a phone and my portfolio and contact details open instantly,
              no app needed. I designed the personal card and the OneTapLasPiñas card in four finishes.
            </p>
          </SectionHead>

          <Reveal className="nfc-controls">
            <p className="mono nfc-label">Back finish · <span>{finish.label}</span></p>
            <div className="swatches" role="radiogroup" aria-label="Card finish">
              {nfc.finishes.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={finish.id === f.id}
                  aria-label={f.label}
                  title={f.label}
                  className={`swatch ${finish.id === f.id ? 'is-active' : ''}`}
                  style={{ background: f.swatch }}
                  onClick={() => chooseFinish(f)}
                />
              ))}
            </div>

            <div className="nfc-buttons">
              <button type="button" className="btn btn-ghost" onClick={() => setFlipped((v) => !v)}>
                <Icon name="flip" size={18} /> Flip card
              </button>
              <button type="button" className="btn btn-primary" onClick={downloadVCard}>
                <Icon name="download" size={18} /> Save my contact
              </button>
            </div>
          </Reveal>
        </div>

        <div
          className="nfc-stage"
          ref={stageRef}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
        >
          <div className="nfc-waves" aria-hidden="true"><span /><span /><span /></div>
          <div className="nfc-enter">
          <div className="nfc-float">
            <div className="nfc-tilt" ref={tiltRef}>
              <button
                type="button"
                className={`nfc-card-3d ${flipped ? 'is-flipped' : ''}`}
                onClick={() => setFlipped((v) => !v)}
                aria-label={flipped ? 'Show front of card' : 'Show back of card'}
                data-cursor="Flip"
              >
                <span className="nfc-face nfc-front">
                  <img src={nfc.front} alt="Front of Matthew Fajardo's personal NFC card" />
                  <span className="nfc-sheen" />
                </span>
                <span className="nfc-face nfc-back">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={finish.id}
                      src={finish.image}
                      alt={`OneTapLasPiñas NFC card, ${finish.label} finish`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </AnimatePresence>
                  <span className="nfc-sheen" />
                </span>
              </button>
            </div>
          </div>
          </div>
          <div className="nfc-shadow" aria-hidden="true" />
          <p className="nfc-hint mono"><Icon name="nfc" size={16} /> Click the card to flip it</p>
        </div>
      </div>
    </section>
  )
}
