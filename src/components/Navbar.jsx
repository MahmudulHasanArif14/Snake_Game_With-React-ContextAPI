import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <div className=" mx-auto py-5 px-10 flex items-center justify-between border-b-red-100 border-b-2">
      
          <h1 className='font-grotesk text-4xl'>SnakeWorld</h1>
          <ul className='flex gap-5 text-lg font-grotesk'>
              <Link to="/">Leaderboard</Link>
              <Link to="/about">Upgrade</Link>
              <Link to="/contact">Profile</Link>
          </ul>
      
      
      </div>
  )
}

export default Navbar   