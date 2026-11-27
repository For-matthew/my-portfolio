import { forwardRef, useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import Modal from './Modal.jsx'
import Icon from './Icons.jsx'
import { projectFilters, projects } from '../data/content.js'

const isExternal = (url) => url?.startsWith('http')
const hostOf = (url) => (isExternal(url) ? new URL(url).host : 'portfolio / projects')

// forwardRef lets AnimatePresence (popLayout) measure cards while they exit.
const ProjectCard = forwardRef(function ProjectCard({ project, wide, onOpen }, ref) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    e.currentTarget.style.setProperty('--rx', `${-py * 5}deg`)
    e.currentTarget.style.setProperty('--ry', `${px * 5}deg`)
  }
  const handleLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <motion.article
      ref={ref}
      layout
      className={`project-card ${wide ? 'is-wide' : ''}`}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <button type="button" className="project-shot" onClick={() => onOpen(project)} data-cursor="View" aria-label={`Open details for ${project.title}`}>
        <span className="browser-bar" aria-hidden="true">
          <span className="mono">{hostOf(project.live)}</span>
        </span>
        <span className="project-img">
          <img src={project.images[0]} alt="" loading="lazy" />
        </span>
        {project.category === 'CWS Games' && (
          <span className="live-badge mono"><span className="status-dot" /> Live</span>
        )}
      </button>

      <div className="project-body">
        <p className="project-cat mono">{project.category} · {project.tagline}</p>
        <h3>{project.title}</h3>
        {wide && <p className="project-desc">{project.desc}</p>}
        <ul className="chip-list">
          {project.stack.slice(0, wide ? 6 : 3).map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="project-actions">
          <button type="button" className="link-btn" onClick={() => onOpen(project)}>
            Details <Icon name="arrow" size={16} />
          </button>
          {project.live && (
            <a className="link-btn" href={project.live} target="_blank" rel="noopener noreferrer">
              {isExternal(project.live) ? 'Play live' : 'View project'} <Icon name="arrowUpRight" size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
})

function ProjectDetails({ project }) {
  const [shot, setShot] = useState(0)
  const count = project.images.length
  const go = (dir) => setShot((s) => (s + dir + count) % count)

  return (
    <div className="pd">
      <div className="pd-gallery">
        <div className="pd-stage">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={project.images[shot]}
              src={project.images[shot]}
              alt={`${project.title} screenshot ${shot + 1}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
            />
          </AnimatePresence>
          {count > 1 && (
            <>
              <button type="button" className="icon-btn pd-nav is-prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="chevronLeft" /></button>
              <button type="button" className="icon-btn pd-nav is-next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="chevronRight" /></button>
            </>
          )}
        </div>
        {count > 1 && (
          <div className="pd-thumbs">
            {project.images.map((src, i) => (
              <button type="button" key={src} className={i === shot ? 'is-active' : ''} onClick={() => setShot(i)} aria-label={`Show screenshot ${i + 1}`}>
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="pd-info">
        <p className="project-cat mono">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="pd-tagline">{project.tagline}</p>
        <p>{project.desc}</p>
        {project.role && (
          <p className="pd-role"><span className="mono">My role</span>{project.role}</p>
        )}
        <ul className="chip-list">
          {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        {project.live && (
          <a className="btn btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">
            {isExternal(project.live) ? 'Play the live game' : 'Open project'} <Icon name="arrowUpRight" size={18} />
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [openProject, setOpenProject] = useState(null)
  const close = useCallback(() => setOpenProject(null), [])

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHead index="04" kicker="Selected work" title="Projects I've built.">
          <p>Live learning games used by kids, my AI e-learning capstone, and the freeCodeCamp builds where I sharpened the fundamentals.</p>
        </SectionHead>

        <div className="filters" role="tablist" aria-label="Filter projects">
          {projectFilters.map((name) => {
            const count = name === 'All' ? projects.length : projects.filter((p) => p.category === name).length
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={filter === name}
                className={filter === name ? 'is-active' : ''}
                onClick={() => setFilter(name)}
              >
                {filter === name && <motion.span className="filter-bg" layoutId="filter-bg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="filter-text">{name} <sup className="mono">{count}</sup></span>
              </button>
            )
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} wide={project.featured} onOpen={setOpenProject} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Modal open={Boolean(openProject)} onClose={close} label={openProject?.title || 'Project'} className="modal-project">
        {openProject && <ProjectDetails project={openProject} />}
      </Modal>
    </section>
  )
}
