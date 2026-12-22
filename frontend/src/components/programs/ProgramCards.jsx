import { useState } from 'react'
import { PROGRAMS_DATA } from '../../data/programsData'
import './ProgramCards.css'

/**
 * Recreated ProgramCards component matching program-cards-v3.html exactly:
 * - Cursor-following 3D tilt & photo parallax
 * - Soft-light spotlight glow following cursor
 * - Rotating gold badge on hover
 * - Accordion click to open navy detail panel with animated points
 * - Fully accessible button toggle with visible focus & prefers-reduced-motion support
 */
export default function ProgramCards({
  heading = 'How we care for every child',
  subheading = 'Six areas of support that give our boys a safe home, a good education, and room to grow. Select a card to see what it includes.',
}) {
  const [openIndex, setOpenIndex] = useState(null)

  const handlePointerMove = (e, index) => {
    if (openIndex === index) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover)').matches) return

    const card = e.currentTarget
    const r = card.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height

    card.style.setProperty('--ry', `${(x - 0.5) * 10}deg`)
    card.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)

    const media = card.querySelector('.program-card-media')
    if (media) {
      const m = media.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - m.left}px`)
      card.style.setProperty('--my', `${e.clientY - m.top}px`)
      const px = `${(0.5 - x) * 14}px`
      const py = `${(0.5 - y) * 10}px`
      media.style.setProperty('--px', px)
      media.style.setProperty('--py', py)
      const img = media.querySelector('img')
      if (img) {
        img.style.setProperty('--px', px)
        img.style.setProperty('--py', py)
      }
    }
  }

  const handlePointerLeave = (e) => {
    const card = e.currentTarget
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
    const img = card.querySelector('.program-card-media img')
    if (img) {
      img.style.setProperty('--px', '0px')
      img.style.setProperty('--py', '0px')
    }
  }

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section className="program-cards-section">
      {heading && (
        <div className="program-cards-head">
          <h2>{heading}</h2>
          {subheading && <p>{subheading}</p>}
        </div>
      )}

      <div className="program-cards-grid" id="grid">
        {PROGRAMS_DATA.map((prog, index) => {
          const isOpen = openIndex === index

          return (
            <article
              key={prog.id}
              className={`program-card ${isOpen ? 'open' : ''}`}
              onPointerMove={(e) => handlePointerMove(e, index)}
              onPointerLeave={handlePointerLeave}
            >
              {/* Media photo area (tappable on mobile & desktop to expand details) */}
              <div
                className="program-card-media cursor-pointer"
                onClick={() => handleToggle(index)}
              >
                <div className="program-card-placeholder">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {prog.icon}
                  </svg>
                </div>

                <img
                  src={prog.img}
                  alt={prog.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />

                <div className="program-card-glow" />
                <span className="program-card-tag">{prog.tag}</span>
              </div>

              {/* Overlapping icon badge */}
              <span className="program-card-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  {prog.icon}
                </svg>
              </span>

              {/* Card toggle button */}
              <button
                type="button"
                className="program-card-toggle"
                aria-expanded={isOpen}
                aria-controls={`program-panel-${index}`}
                onClick={() => handleToggle(index)}
              >
                <h3 className="program-card-title">{prog.title}</h3>
                <p className="program-card-desc">{prog.desc}</p>
                <span className="program-card-more">
                  {isOpen ? "Hide details" : "See what's included"}{' '}
                  <span className="arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </button>

              {/* Smooth expandable panel */}
              <div
                className="program-card-panel"
                id={`program-panel-${index}`}
                aria-hidden={!isOpen}
              >
                <div className="program-card-panel-inner">
                  <ul className="program-card-details">
                    {prog.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
