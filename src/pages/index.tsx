import Nav from '@/layouts/nav'
import React from 'react'
import Landing from './LandingPage'

const Pages = () => {
  return (
    <div>
      <header>
        <img src="/img/logoAdenike.png" alt="" className='w-12 h-8'/>
        <Nav/>
      </header>
      <div>
        <Landing/>
      </div>
    </div>
  )
}

export default Pages