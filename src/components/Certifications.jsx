import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import Modal from './Modal.jsx'
import Icon from './Icons.jsx'
import { certifications } from '../data/content.js'

export default function Certifications() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="certifications" className="section">
      <div className="wrap">
        <SectionHead index="07" kicker="Credentials" title="Certifications.">
          <p>Click any certificate to view it in full and verify it.</p>
        </SectionHead>

        <div className="certs-grid">
          {certifications.map((cert, i) => (
            <motion.button
              type="button"
              key={cert.title}
              className={`cert-card ${cert.note ? 'is-wide' : ''}`}
              onClick={() => setOpen(cert)}
              data-cursor="View"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="cert-img">
                <img src={cert.image} alt="" loading="lazy" />
                <span className="cert-zoom" aria-hidden="true"><Icon name="eye" size={20} /></span>
              </span>
              <span className="cert-body">
                <span className="cert-issuer mono">{cert.issuer}</span>
                <span className="cert-title">{cert.title}</span>
                {cert.note && <span className="cert-note">{cert.note}</span>}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <Modal open={Boolean(open)} onClose={close} label={open?.title || 'Certificate'} className="modal-cert">
        {open && (
          <div className="cert-view">
            <img src={open.image} alt={`${open.title} certificate`} />
            <div className="cert-view-info">
              <div>
                <p className="mono">{open.issuer}</p>
                <h3>{open.title}</h3>
              </div>
              {open.href && (
                <a className="btn btn-primary btn-sm" href={open.href} target="_blank" rel="noopener noreferrer">
                  Verify credential <Icon name="arrowUpRight" size={16} />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
