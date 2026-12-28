import React, { useEffect, useState } from 'react'
import { trackEvent } from '../utils/analytics'
import { useInView, useInteractiveFrame } from '../utils/motion'

const GifSection = ({ section }) => {
  const [openModal, setOpenModal] = useState(false)
  const [cardRef, isVisible] = useInView({ threshold: 0.1 })
  const tiltFrame = useInteractiveFrame(section.featured ? 3.2 : 2.2)

  const handleTrackClick = (type) => {
    trackEvent('click', `${section.h2}_${type}`)
  }

  useEffect(() => {
    if (!openModal) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenModal(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openModal])

  if (section.featured) {
    return (
      <>
        <article
          ref={cardRef}
          className={`featured-case scroll-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className='case-info'>
            <div className='case-meta mono-meta'>
              <span>{section.index}</span>
              <span className='meta-dot'>·</span>
              <span>{section.period}</span>
            </div>

            <h2 className='case-title'>
              <a
                href={section.href}
                target='_blank'
                rel='noreferrer'
                onClick={() => handleTrackClick('main_link')}
              >
                {section.h2}
              </a>
            </h2>

            {section.role && <p className='case-role'>{section.role}</p>}

            <p className='case-summary'>{section.p}</p>

            <p className='case-stack mono-meta'>
              {section.libraries.join(' · ')}
            </p>

            <div className='case-links'>
              <a
                href={section.href}
                target='_blank'
                rel='noreferrer'
                className='text-action-primary'
                onClick={() => handleTrackClick('main_link')}
              >
                Visit live site <span className='arrow-glyph'>↗</span>
              </a>
              <button
                type='button'
                className='text-action-muted'
                onClick={() => {
                  handleTrackClick('details_modal')
                  setOpenModal(true)
                }}
              >
                Stack notes
              </button>
              {section.github && (
                <a
                  href={section.github}
                  target='_blank'
                  rel='noreferrer'
                  className='text-action-muted'
                  onClick={() => handleTrackClick('github_link')}
                >
                  Source <span className='arrow-glyph'>↗</span>
                </a>
              )}
            </div>
          </div>

          <a
            href={section.href}
            target='_blank'
            rel='noreferrer'
            className='case-preview-link'
            onClick={() => handleTrackClick('main_link')}
            aria-label={`Open ${section.h2}`}
          >
            <div
              ref={tiltFrame.ref}
              onMouseMove={tiltFrame.onMouseMove}
              onMouseLeave={tiltFrame.onMouseLeave}
              className='preview-frame interactive-tilt'
            >
              <img src={section.img} alt={`${section.h2} preview`} />
              <div className='frame-sheen' aria-hidden='true' />
            </div>
          </a>
        </article>

        {openModal && (
          <ProjectModal
            section={section}
            onClose={() => setOpenModal(false)}
            onTrack={handleTrackClick}
          />
        )}
      </>
    )
  }

  return (
    <>
      <article
        ref={cardRef}
        className={`archive-item scroll-item ${isVisible ? 'is-visible' : ''}`}
      >
        <a
          href={section.href}
          target='_blank'
          rel='noreferrer'
          className='archive-thumb-link'
          onClick={() => handleTrackClick('main_link')}
          aria-label={`Open ${section.h2}`}
        >
          <div
            ref={tiltFrame.ref}
            onMouseMove={tiltFrame.onMouseMove}
            onMouseLeave={tiltFrame.onMouseLeave}
            className='preview-frame archive-frame interactive-tilt'
          >
            <img
              src={section.img}
              alt={`${section.h2} preview`}
              loading='lazy'
            />
            <div className='frame-sheen' aria-hidden='true' />
          </div>
        </a>

        <div className='archive-body'>
          <div className='case-meta mono-meta'>
            <span>{section.index}</span>
            <span className='meta-dot'>·</span>
            <span>{section.period}</span>
          </div>

          <h3 className='archive-title'>
            <a
              href={section.href}
              target='_blank'
              rel='noreferrer'
              onClick={() => handleTrackClick('main_link')}
            >
              {section.h2}
            </a>
          </h3>

          <p className='archive-summary'>{section.p}</p>

          <p className='case-stack mono-meta'>
            {section.libraries.join(' · ')}
          </p>

          <div className='case-links'>
            <a
              href={section.href}
              target='_blank'
              rel='noreferrer'
              className='text-action-primary'
              onClick={() => handleTrackClick('main_link')}
            >
              Live <span className='arrow-glyph'>↗</span>
            </a>
            <button
              type='button'
              className='text-action-muted'
              onClick={() => {
                handleTrackClick('details_modal')
                setOpenModal(true)
              }}
            >
              Details
            </button>
            {section.github && (
              <a
                href={section.github}
                target='_blank'
                rel='noreferrer'
                className='text-action-muted'
                onClick={() => handleTrackClick('github_link')}
              >
                Code <span className='arrow-glyph'>↗</span>
              </a>
            )}
          </div>
        </div>
      </article>

      {openModal && (
        <ProjectModal
          section={section}
          onClose={() => setOpenModal(false)}
          onTrack={handleTrackClick}
        />
      )}
    </>
  )
}

const ProjectModal = ({ section, onClose, onTrack }) => {
  return (
    <div
      className='dialog-overlay'
      onClick={onClose}
      role='dialog'
      aria-modal='true'
      aria-labelledby={`dialog-title-${section.index}`}
    >
      <div className='dialog-sheet' onClick={(e) => e.stopPropagation()}>
        <div className='dialog-top'>
          <div>
            <span className='mono-meta'>
              {section.index} / {section.period}
            </span>
            <h3 id={`dialog-title-${section.index}`} className='dialog-title'>
              {section.h2}
            </h3>
          </div>
          <button
            type='button'
            className='dialog-close mono-meta'
            onClick={onClose}
            aria-label='Close dialog'
          >
            ESC ✕
          </button>
        </div>

        <p className='dialog-copy'>{section.p}</p>

        <div className='dialog-stack'>
          <span className='mono-meta dialog-label'>STACK &amp; TOOLS</span>
          <ul className='dialog-list'>
            {section.libraries.map((lib) => (
              <li key={lib}>{lib}</li>
            ))}
          </ul>
        </div>

        <div className='dialog-footer'>
          <a
            href={section.href}
            target='_blank'
            rel='noreferrer'
            className='action-solid'
            onClick={() => onTrack('modal_visit_link')}
          >
            Open live site ↗
          </a>
          {section.github && (
            <a
              href={section.github}
              target='_blank'
              rel='noreferrer'
              className='action-ghost'
              onClick={() => onTrack('modal_github_link')}
            >
              View repository ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default GifSection
