import React from 'react'
import Navbar from './components/Navbar'
import UserSection from './components/UserSection';

const App = () => {
  return (
    <div className="w-screen h-screen bg-(--Neutral-color) text-white overflow-hidden">
      <Navbar />
      <UserSection />
    </div>
  );
}

export default App