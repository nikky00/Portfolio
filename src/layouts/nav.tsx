import React from 'react'

const Nav = () => {
  return (
    <div className='bg-gray-300 border border-1 rounded-xl justify-center items-center'>
        <li className='flex gap-4'>
            <ul>Home</ul>
            <ul>Projects</ul>
            <ul>About</ul>
            <ul>Contact</ul>
            <ul>Resume</ul>
        </li>
    </div>
  )
}

export default Nav