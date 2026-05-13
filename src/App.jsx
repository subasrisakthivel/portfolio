import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Navbar } from './Component/Navbar'
import { Hero } from './Component/Hero'
import  About from './Component/About'
import Project from './Component/Project'


function App() {
 

  return (
    <>
      <div>
        <Navbar/>
        <Hero/>
        <About/>
        <Project/>
      </div>
    </>
  )
}

export default App
