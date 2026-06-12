import React from 'react'
import ProfileCard from './ProfileCard'
import GameBoard from './GameBoard'

const UserSection = () => {
  return (
      <div className="flex w-full h-[calc(100vh-80px)]">
          <ProfileCard />  
          
          <GameBoard />


    </div>
  )
}

export default UserSection