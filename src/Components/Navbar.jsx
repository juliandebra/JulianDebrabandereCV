import React, { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons'
import { trackEvent } from '../utils/analytics'

const NAV_ITEMS = [
  { id: 'profile', label: 'Profile' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Work' },
]

const Navbar = ({
  activeSection,
  redirectAbout,
  redirectTech,
  redirectProjects,
  theme,
  setTheme,
}) => {
  const navRef = useRef(null)
  const btnRefs = useRef({})
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false })

  const handlers = {
    profile: redirectAbout,
    stack: redirectTech,
    work: redirectProjects,
  }

  useEffect(() => {
    const updateIndicator = () => {
      const el = btnRefs.current[activeSection]
      const parent = navRef.current
      if (!el || !parent) return
      setIndicator({
        left: el.offsetLeft,
        width: el.offsetWidth,
        ready: true,
      })
    }

    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeSection])

  return (
    <header className='topbar'>
      <div className='topbar-inner'>
        <button
          type='button'
          className='topbar-identity'
          onClick={redirectAbout}
        >
          <span className='identity-name'>Julián Debrabandere</span>
          <span className='identity-role mono-meta'>
            / Full Stack &amp; AI Engineer
          </span>
        </button>

        <nav ref={navRef} className='topbar-nav' aria-label='Primary'>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              ref={(node) => {
                btnRefs.current[item.id] = node
              }}
              type='button'
              className={`topbar-link ${
                activeSection === item.id ? 'is-active' : ''
              }`}
              onClick={handlers[item.id]}
            >
              {item.label}
            </button>
          ))}
          <span
            className='nav-active-bar'
            aria-hidden='true'
            style={{
              opacity: indicator.ready ? 1 : 0,
              width: `${indicator.width}px`,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
            }}
          />
        </nav>

        <div className='topbar-controls'>
          <a
            href='https://github.com/juliandebra'
            target='_blank'
            rel='noreferrer'
            className='control-link'
            aria-label='GitHub profile'
            onClick={() => trackEvent('click', 'github_main_link')}
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a
            href='https://www.linkedin.com/in/juliandebra/'
            target='_blank'
            rel='noreferrer'
            className='control-link'
            aria-label='LinkedIn profile'
            onClick={() => trackEvent('click', 'linkedin_main_link')}
          >
            <FontAwesomeIcon icon={faLinkedinIn} />
          </a>

          <button
            type='button'
            role='switch'
            aria-checked={theme}
            className={`theme-toggle-switch ${theme ? 'is-checked' : ''}`}
            onClick={() => setTheme(!theme)}
            aria-label={
              theme ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={theme ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span className='switch-track-icon icon-sun' aria-hidden='true'>
              <FontAwesomeIcon icon={faSun} />
            </span>
            <span className='switch-track-icon icon-moon' aria-hidden='true'>
              <FontAwesomeIcon icon={faMoon} />
            </span>
            <span className='switch-thumb' aria-hidden='true'>
              <FontAwesomeIcon icon={theme ? faMoon : faSun} />
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
