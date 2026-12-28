import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import About from './Components/About'
import Tech from './Components/Tech'
import Projects from './Components/Projects'
import { trackEvent } from './utils/analytics'
import { useActiveSection } from './utils/motion'

function App() {
  const projectsRef = useRef(null)
  const techRef = useRef(null)
  const aboutRef = useRef(null)
  const hasTracked = useRef(false)

  const sectionRefs = useMemo(
    () => [aboutRef, techRef, projectsRef],
    []
  )
  const activeSection = useActiveSection(sectionRefs)

  const redirectProjects = () => {
    projectsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  const redirectTech = () => {
    techRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  const redirectAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const localTheme = localStorage.getItem('theme') === 'false' ? false : true
  const [theme, setTheme] = useState(localTheme)

  useEffect(() => {
    localStorage.setItem('theme', JSON.stringify(theme))
  }, [theme])

  useEffect(() => {
    if (!hasTracked.current) {
      trackEvent('page_view', 'home_load')
      hasTracked.current = true
    }
  }, [])

  return (
    <div className={`page-root ${theme ? 'is-dark' : 'is-light'}`}>
      <Navbar
        activeSection={activeSection}
        redirectAbout={redirectAbout}
        redirectTech={redirectTech}
        redirectProjects={redirectProjects}
        theme={theme}
        setTheme={setTheme}
      />

      <main className='layout-wrap'>
        <About aboutRef={aboutRef} redirectProjects={redirectProjects} />
        <Tech techRef={techRef} />
        <Projects projectsRef={projectsRef} />
      </main>

      <footer className='footer-bar'>
        <div className='footer-inner'>
          <span className='mono-meta'>
            JULIÁN DEBRABANDERE — ROSARIO, AR
          </span>
          <a
            href='mailto:julian.debra25@gmail.com'
            className='footer-mail'
            onClick={() => trackEvent('click', 'footer_email')}
          >
            julian.debra25@gmail.com
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
