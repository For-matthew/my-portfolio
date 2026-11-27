import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import Magnetic from './Magnetic.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icons.jsx'
import { profile } from '../data/content.js'

// Keep these in sync with the limits in api/contact.js.
const LIMITS = { name: 80, email: 254, message: 2000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate({ name, email, message }) {
  if (name.trim().length < 2) return 'Please enter your name.'
  if (!EMAIL_RE.test(email.trim())) return 'Please enter a valid email address.'
  if (message.trim().length < 10) return 'Your message is a little short (10 characters minimum).'
  return ''
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '', company: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const startedAt = useRef(Date.now())

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch (e) {}
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const problem = validate(values)
    if (problem) {
      setError(problem)
      setStatus('error')
      return
    }

    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, startedAt: startedAt.current }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again later.')
      setStatus('sent')
      setValues({ name: '', email: '', message: '', company: '' })
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again, or email me directly.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section on-green contact-section">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <SectionHead index="09" kicker="Contact" title="Let's build something together.">
            <p>Open to web developer roles, freelance projects, and collaborations. Tell me about your idea and I'll get back to you.</p>
          </SectionHead>

          <Reveal className="contact-links">
            <div className="contact-link">
              <span className="contact-ico"><Icon name="mail" /></span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" className="icon-btn copy-btn" onClick={copyEmail} aria-label="Copy email address">
                <Icon name={copied ? 'check' : 'copy'} size={16} />
              </button>
              <AnimatePresence>
                {copied && (
                  <motion.span className="copied mono" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <div className="contact-link">
              <span className="contact-ico"><Icon name="phone" /></span>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </div>
            <div className="contact-link">
              <span className="contact-ico"><Icon name="github" /></span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/For-matthew</a>
            </div>
            <div className="contact-link">
              <span className="contact-ico"><Icon name="linkedin" /></span>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/matthew-fajardo</a>
            </div>
          </Reveal>
        </div>

        <Reveal className="contact-form-wrap" delay={0.1}>
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="sent"
                className="form-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <svg viewBox="0 0 52 52" className="success-check" aria-hidden="true">
                  <circle cx="26" cy="26" r="24" />
                  <path d="M15 27l7 7 15-16" />
                </svg>
                <h3>Message sent!</h3>
                <p>Thank you for reaching out. I'll reply to your email soon.</p>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus('idle')}>Send another message</button>
              </motion.div>
            ) : (
              <motion.form key="form" className="contact-form" onSubmit={handleSubmit} noValidate initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="field">
                  <input id="name" name="name" type="text" placeholder=" " autoComplete="name" required maxLength={LIMITS.name} value={values.name} onChange={update} />
                  <label htmlFor="name">Your name</label>
                </div>
                <div className="field">
                  <input id="email" name="email" type="email" placeholder=" " autoComplete="email" required maxLength={LIMITS.email} value={values.email} onChange={update} />
                  <label htmlFor="email">Email address</label>
                </div>
                <div className="field">
                  <textarea id="message" name="message" rows="5" placeholder=" " required maxLength={LIMITS.message} value={values.message} onChange={update} />
                  <label htmlFor="message">Tell me about your project</label>
                  <span className="field-count mono">{values.message.length} / {LIMITS.message}</span>
                </div>

                {/* Honeypot: hidden from people, but bots fill it in. */}
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={update} />
                </div>

                <Magnetic as={motion.button} type="submit" className="btn btn-primary btn-block" strength={14} whileTap={{ scale: 0.97 }} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'} <Icon name="arrow" size={18} />
                </Magnetic>
                <p className={`form-note ${status === 'error' ? 'is-error' : ''}`} role="status" aria-live="polite">
                  {status === 'error' ? error : ' '}
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
