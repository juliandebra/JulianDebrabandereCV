import React from 'react'
import ProfileImage from '../assets/ProfileImage.jpg'
import { trackEvent } from '../utils/analytics'
import { useInView, useMagnetic } from '../utils/motion'

const HEADLINE_LINES = [
  'Building web software and',
  'auditable AI automation',
  'where business complexity',
  'is unavoidable.',
]

const About = ({ aboutRef, redirectProjects }) => {
  const [revealRef, isVisible] = useInView({ threshold: 0.05 })
  const magneticPrimary = useMagnetic(0.2)
  const magneticSecondary = useMagnetic(0.16)

  return (
    <section
      ref={aboutRef}
      data-section='profile'
      className={`section-block intro-block ${isVisible ? 'is-revealed' : ''}`}
    >
      <div ref={revealRef} className='section-rule-header'>
        <span className='mono-meta'>PROFILE</span>
        <span className='mono-meta'>ROSARIO, ARGENTINA (UTC−3)</span>
      </div>

      <div className='intro-grid'>
        <aside className='intro-portrait-col reveal-fade delay-1'>
          <figure className='portrait-frame'>
            <div className='portrait-img-wrap'>
              <img
                src={ProfileImage}
                className='portrait-img'
                alt='Julián Debrabandere'
              />
            </div>
            <figcaption className='portrait-caption mono-meta'>
              Forward Deployed · Web &amp; AI Systems
            </figcaption>
          </figure>
        </aside>

        <div className='intro-copy-col'>
          <h1
            className='intro-headline'
            aria-label={HEADLINE_LINES.join(' ')}
          >
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className='headline-mask' aria-hidden='true'>
                <span
                  className='headline-line'
                  style={{ '--line-idx': i }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className='intro-paragraphs reveal-fade delay-2'>
            <p>
              I’m a Full Stack &amp; AI Engineer working primarily with{' '}
              <strong>TypeScript, Next.js, React, and Node.js</strong>. At{' '}
              <a
                href='https://www.lookingfortrouble.ai/'
                target='_blank'
                rel='noreferrer'
                className='inline-link'
              >
                Looking for Trouble
              </a>
              , I partner directly with corporate clients to translate messy
              accounting, financial, and operational bottlenecks into
              multi-tenant, compliance-ready production software.
            </p>
            <p>
              Previously, I’ve served as the sole technical decision-maker on
              legacy modernizations, architected SaaS frontends and cloud
              monitoring dashboards, and taught web engineering to over 500
              students—an experience that shaped how I structure code and
              communicate technical trade-offs.
            </p>
          </div>

          <div className='intro-actions reveal-fade delay-3'>
            <a
              ref={magneticPrimary.ref}
              onMouseMove={magneticPrimary.onMouseMove}
              onMouseLeave={magneticPrimary.onMouseLeave}
              href='mailto:julian.debra25@gmail.com'
              className='action-solid magnetic-btn'
              onClick={() => trackEvent('click', 'contact_email_cta')}
            >
              Get in touch ↗
            </a>
            <button
              ref={magneticSecondary.ref}
              onMouseMove={magneticSecondary.onMouseMove}
              onMouseLeave={magneticSecondary.onMouseLeave}
              type='button'
              className='action-ghost magnetic-btn'
              onClick={redirectProjects}
            >
              Selected work ↓
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
