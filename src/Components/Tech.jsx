import React, { useState } from 'react'
import Html from '../assets/html.png'
import Css from '../assets/css.png'
import Js from '../assets/typescript.png'
import ReactLogo from '../assets/react.png'
import Fb from '../assets/firebase.png'
import Py from '../assets/python.png'
import Sql from '../assets/sql.png'
import Node from '../assets/node.png'
import C from '../assets/c.png'
import Jira from '../assets/jira.png'
import Motoko from '../assets/Motoko.jpg'
import PgLogo from '../assets/pg-logo.svg'
import seqLogo from '../assets/sequelize-logo.svg'
import Next from '../assets/next-js.svg'
import Make from '../assets/make.webp'
import Antigravity from '../assets/antigravity.webp'
import Nest from '../assets/nest.png'
import Prisma from '../assets/prisma.png'
import Tailwind from '../assets/tailwind.png'
import Aws from '../assets/aws.png'
import Postman from '../assets/postman.png'
import Supabase from '../assets/supabase.png'

const Tech = () => {
  const [tooltip, setTooltip] = useState({ text: '', visible: false, x: 0, y: 0 })

  const handleMouseEnter = (e, text) => {
    const rect = e.target.getBoundingClientRect()
    console.log('Tooltip hover:', text, rect)
    setTooltip({
      text,
      visible: true,
      x: rect.left + rect.width / 2,
      y: rect.top - 8,
    })
  }

  const handleMouseLeave = () => {
    setTooltip({ ...tooltip, visible: false })
  }

  const handleClick = (e, text) => {
    const rect = e.target.getBoundingClientRect()
    console.log('Tooltip click:', text, rect)
    setTooltip({
      text,
      visible: true,
      x: rect.left + rect.width / 2,
      y: rect.top - 8,
    })
  }

  return (
    <>
      <h1 className='Subtitle'>Technologies</h1>
      <div className='Tech'>
        <img
          src={Next}
          alt='next'
          className='next'
          onMouseEnter={(e) => handleMouseEnter(e, 'Next.js')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Next.js')}
        />
        <img
          src={ReactLogo}
          alt='react'
          className='react'
          onMouseEnter={(e) => handleMouseEnter(e, 'React')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'React')}
        />
        <img
          src={Html}
          alt='html'
          className='html'
          onMouseEnter={(e) => handleMouseEnter(e, 'HTML')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'HTML')}
        />
        <img
          src={Css}
          alt='css'
          className='css'
          onMouseEnter={(e) => handleMouseEnter(e, 'CSS')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'CSS')}
        />
        <img
          src={Js}
          alt='js'
          className='js'
          onMouseEnter={(e) => handleMouseEnter(e, 'Javascript')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Javascript')}
        />
        <img
          src={Fb}
          alt='firebase'
          className='firebase'
          onMouseEnter={(e) => handleMouseEnter(e, 'Firebase')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Firebase')}
        />
        <img
          src={Py}
          alt='python'
          className='python'
          onMouseEnter={(e) => handleMouseEnter(e, 'Python')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Python')}
        />
        <img
          src={Sql}
          alt='sql'
          className='sql'
          onMouseEnter={(e) => handleMouseEnter(e, 'SQL')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'SQL')}
        />
        <img
          src={Node}
          alt='node'
          className='node'
          onMouseEnter={(e) => handleMouseEnter(e, 'Node.js')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Node.js')}
        />
        <img
          src={C}
          alt='c'
          className='c'
          onMouseEnter={(e) => handleMouseEnter(e, 'C')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'C')}
        />
        <img
          src={Jira}
          alt='jira'
          className='jira'
          onMouseEnter={(e) => handleMouseEnter(e, 'Jira')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Jira')}
        />
        <img
          src={PgLogo}
          alt='postgreSQL'
          className='pg'
          onMouseEnter={(e) => handleMouseEnter(e, 'PostgreSQL')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'PostgreSQL')}
        />
        <img
          src={seqLogo}
          alt='sequelize'
          className='sequelize'
          onMouseEnter={(e) => handleMouseEnter(e, 'Sequelize')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Sequelize')}
        />
        <img
          src={Motoko}
          alt='motoko'
          className='motoko'
          onMouseEnter={(e) => handleMouseEnter(e, 'Motoko')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Motoko')}
        />
        <img
          src={Aws}
          alt='aws'
          className='aws'
          onMouseEnter={(e) => handleMouseEnter(e, 'AWS')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'AWS')}
        />
        <img
          src={Postman}
          alt='postman'
          className='postman'
          onMouseEnter={(e) => handleMouseEnter(e, 'Postman')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Postman')}
        />
        <img
          src={Supabase}
          alt='supabase'
          className='supabase'
          onMouseEnter={(e) => handleMouseEnter(e, 'Supabase')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Supabase')}
        />
        <img
          src={Antigravity}
          alt='antigravity'
          className='antigravity'
          onMouseEnter={(e) => handleMouseEnter(e, 'Antigravity')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Antigravity')}
        />
        <img
          src={Nest}
          alt='nest'
          className='nest'
          onMouseEnter={(e) => handleMouseEnter(e, 'Nest.js')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Nest.js')}
        />
        <img
          src={Prisma}
          alt='prisma'
          className='prisma'
          onMouseEnter={(e) => handleMouseEnter(e, 'Prisma')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Prisma')}
        />
        <img
          src={Tailwind}
          alt='tailwind'
          className='tailwind'
          onMouseEnter={(e) => handleMouseEnter(e, 'Tailwind')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Tailwind')}
        />
        <img
          src={Make}
          alt='make'
          className='make'
          onMouseEnter={(e) => handleMouseEnter(e, 'Make')}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => handleClick(e, 'Make')}
        />
      </div>

      {tooltip.visible && (
        <div
          className='custom-tooltip'
          style={{
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
            transform: 'translateX(-50%) translateY(-100%)',
          }}
        >
          {tooltip.text}
        </div>
      )}
    </>
  )
}

export default Tech
