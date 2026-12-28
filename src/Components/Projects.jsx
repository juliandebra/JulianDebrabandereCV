import React from 'react'
import JcGif from '../assets/vinilosgif.gif'
import Somos from '../assets/Somos Mas - ONG.gif'
import Hf from '../assets/hotelfoodgif.gif'
import Nular from '../assets/nulargif.gif'
import GifSection from './GifSection'
import MyNotes from '../assets/myNotes.gif'
import GPgif from '../assets/GP demo.gif'
import LftPreview from '../assets/lft-preview.png'
import { useInView } from '../utils/motion'

const Projects = ({ projectsRef }) => {
  const [headerRef, headerVisible] = useInView()
  const [archiveRef, archiveVisible] = useInView()

  const featuredSections = [
    {
      index: '01',
      period: '2026 — PRESENT',
      role: 'Full Stack & AI Engineer (Forward Deployed)',
      href: 'https://www.lookingfortrouble.ai/',
      img: LftPreview,
      h2: 'Looking for Trouble',
      featured: true,
      p: 'End-to-end engineering of auditable AI automation systems for corporate finance and accounting operations. Core contributor on Radiant — automating invoice, voucher, and bank statement reconciliations (PDF, XLSX, CSV) under multi-tenant compliance, integrated with ERPs, WhatsApp/email channels, and real-time Chrome extensions.',
      libraries: [
        'Next.js',
        'TypeScript',
        'Vercel AI SDK',
        'Supabase',
        'Drizzle ORM',
        'Claude & Orca',
        'Kapso',
        'MCP & Evals',
        'Chrome Extensions',
      ],
    },
    {
      index: '02',
      period: '2025 — 2026',
      role: 'Frontend Developer',
      href: 'https://www.heritagepassport.co/',
      img: GPgif,
      h2: 'GlobalCitizens',
      featured: true,
      p: 'Architected the frontend for a global mobility and visa processing SaaS featuring an interactive Country Explorer and step-by-step Plan Manager. Engineered state management for eligibility scoring algorithms, payment & OAuth flows, and secure document handling across 1,400+ production contributions.',
      libraries: [
        'Next.js',
        'TypeScript',
        'TanStack Query',
        'Framer Motion',
        'Tailwind CSS',
        'Google Maps API',
        'React Hook Form',
      ],
    },
  ]

  const archiveSections = [
    {
      index: '03',
      period: 'UX RESEARCH SAAS',
      href: 'https://clientes.nular.co/',
      img: Nular,
      h2: 'Nular',
      p: 'Usability testing platform enabling UX/UI designers to embed live prototypes, run interactive user sessions across browsers, and aggregate qualitative quiz feedback.',
      libraries: [
        'React',
        'Firebase',
        'Redux',
        'Chakra UI',
        'Styled Components',
        'd3 Cloud',
      ],
    },
    {
      index: '04',
      period: 'FULL STACK APP',
      href: 'https://ensolvers-front-yi4a.vercel.app/',
      img: MyNotes,
      h2: 'myNotes App',
      p: 'Full-stack note management application with tagging and archive workflows, powered by a React SPA, Node/Express REST API, and relational PostgreSQL storage.',
      libraries: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Sequelize'],
      github: 'https://github.com/juliandebra/ensolvers-front',
    },
    {
      index: '05',
      period: '3D E-COMMERCE',
      href: 'https://jc-front.vercel.app/',
      img: JcGif,
      h2: 'Johnny Cash Vinilos',
      p: 'Vinyl store e-commerce combining interactive 3D rendering (React Three Fiber) with catalog persistence on Firebase and Mercado Pago checkout integration.',
      libraries: [
        'React',
        'Three Fiber',
        'Node.js',
        'Firebase',
        'Mercado Pago',
      ],
    },
    {
      index: '06',
      period: 'NGO BACKOFFICE',
      href: 'https://ongsomos-mas.vercel.app/',
      img: Somos,
      h2: 'Somos más - Alkemy',
      p: 'Institutional portal and CMS backoffice built in an agile squad, allowing NGO staff to manage articles, campaigns, maps, and donations.',
      libraries: ['React', 'Redux', 'Jest', 'Formik', 'Leaflet', 'Mercado Pago'],
      github: 'https://github.com/alkemyTech/OT144-CLIENT',
    },
    {
      index: '07',
      period: 'FRONTEND APP',
      href: 'https://hotel-food-chi.vercel.app/',
      img: Hf,
      h2: 'HotelFood Menues',
      p: 'Recipe search and daily menu planner featuring authentication, dynamic filtering, nutritional breakdown views, and custom menu composition.',
      libraries: ['React', 'Formik', 'Axios', 'React Bootstrap', 'React Router'],
      github: 'https://github.com/juliandebra/HotelFood',
    },
  ]

  return (
    <section
      ref={projectsRef}
      data-section='work'
      className={`section-block ${headerVisible ? 'is-revealed' : ''}`}
    >
      <div ref={headerRef} className='section-rule-header'>
        <span className='mono-meta'>SELECTED WORK</span>
        <span className='mono-meta'>PRODUCTION &amp; ARCHIVE</span>
      </div>

      <div className='featured-list'>
        {featuredSections.map((section) => (
          <GifSection key={section.h2} section={section} />
        ))}
      </div>

      <div
        ref={archiveRef}
        className={`archive-subheader ${archiveVisible ? 'is-revealed' : ''}`}
      >
        <span className='mono-meta'>EARLIER PROJECTS &amp; OPEN SOURCE</span>
      </div>

      <div className='archive-grid'>
        {archiveSections.map((section) => (
          <GifSection key={section.h2} section={section} />
        ))}
      </div>
    </section>
  )
}

export default Projects
