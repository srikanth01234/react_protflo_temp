import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

const App = () => {
  return (
    <div className='top-0 left h-screen w-full' >
      <div className='hide-scrollbar' >

    <div
  className="
    absolute top-0 z-[-2] h-screen w-screen
    rotate-180 transform
  bg-[linear-gradient(180deg,rgba(95,55,60,1)_0%,rgba(55,41,62,1)_100%)]"
></div>
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
    </div>
      </div>
  )
}

export default App