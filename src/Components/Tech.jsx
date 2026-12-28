import React from 'react'
import Html from '../assets/html.png'
import Css from '../assets/css.png'
import Ts from '../assets/typescript.png'
import Js from '../assets/javascript.png'
import ReactLogo from '../assets/react.png'
import ReactNativeLogo from '../assets/react.svg'
import Fb from '../assets/firebase.png'
import Py from '../assets/python.png'
import Sql from '../assets/sql.png'
import Node from '../assets/node.png'
import Jira from '../assets/jira.png'
import PgLogo from '../assets/pg-logo.svg'
import SeqLogo from '../assets/sequelize-logo.svg'
import Next from '../assets/next-js.svg'
import Make from '../assets/make.webp'
import Antigravity from '../assets/antigravity.webp'
import Nest from '../assets/nest.png'
import Prisma from '../assets/prisma.png'
import Tailwind from '../assets/tailwind.png'
import Aws from '../assets/aws.png'
import Postman from '../assets/postman.png'
import Supabase from '../assets/supabase.png'
import Claude from '../assets/claude.svg'
import Orca from '../assets/orca.svg'
import Vercel from '../assets/vercel.svg'
import Kapso from '../assets/kapso.png'
import Drizzle from '../assets/drizzle.svg'
import { useInView } from '../utils/motion'

const stackGroups = [
  {
    category: 'Core, Web & Mobile',
    items: [
      { name: 'TypeScript', src: Ts },
      { name: 'Next.js', src: Next, invertInDark: true },
      { name: 'React', src: ReactLogo },
      { name: 'React Native', src: ReactNativeLogo },
      { name: 'JavaScript', src: Js },
      { name: 'Tailwind CSS', src: Tailwind },
      { name: 'HTML5', src: Html },
      { name: 'CSS3', src: Css },
    ],
  },
  {
    category: 'AI, Agents & Automation',
    items: [
      { name: 'Claude', src: Claude },
      { name: 'Orca', src: Orca, invertInLight: true },
      { name: 'Vercel & AI SDK', src: Vercel, invertInDark: true },
      { name: 'Kapso', src: Kapso, roundedBadge: true },
      { name: 'Antigravity', src: Antigravity },
      { name: 'Python', src: Py },
      { name: 'Make', src: Make },
    ],
  },
  {
    category: 'Backend, Data & Cloud',
    items: [
      { name: 'Node.js', src: Node },
      { name: 'Nest.js', src: Nest },
      { name: 'Supabase', src: Supabase },
      { name: 'Drizzle ORM', src: Drizzle },
      { name: 'PostgreSQL', src: PgLogo },
      { name: 'Prisma', src: Prisma },
      { name: 'Sequelize', src: SeqLogo },
      { name: 'SQL', src: Sql },
      { name: 'AWS', src: Aws },
      { name: 'Firebase', src: Fb },
      { name: 'Postman', src: Postman },
      { name: 'Jira', src: Jira },
    ],
  },
]

const Tech = ({ techRef }) => {
  const [revealRef, isVisible] = useInView()

  return (
    <section
      ref={techRef}
      data-section='stack'
      className={`section-block ${isVisible ? 'is-revealed' : ''}`}
    >
      <div ref={revealRef} className='section-rule-header'>
        <span className='mono-meta'>TECHNICAL INDEX</span>
        <span className='mono-meta'>DAILY PRODUCTION STACK</span>
      </div>

      <div className='stack-ledger'>
        {stackGroups.map((group, groupIdx) => (
          <div
            key={group.category}
            className='stack-row reveal-row'
            style={{ '--row-idx': groupIdx }}
          >
            <h2 className='stack-category'>{group.category}</h2>
            <ul className='stack-items'>
              {group.items.map((item) => {
                const classes = [
                  'stack-icon',
                  item.invertInDark ? 'invert-on-dark' : '',
                  item.invertInLight ? 'invert-on-light' : '',
                  item.roundedBadge ? 'rounded-badge-icon' : '',
                ]
                  .filter(Boolean)
                  .join(' ')

                return (
                  <li key={item.name} className='stack-item'>
                    <img
                      src={item.src}
                      alt=''
                      aria-hidden='true'
                      className={classes}
                      loading='lazy'
                    />
                    <span>{item.name}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Tech
