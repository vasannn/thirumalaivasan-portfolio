import React from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Footer from './components/Footer'
import Experience from './components/Experience'
import Project from './components/Project'
import Skills from './components/Skills'
import Education from './components/Education'

function App() {
  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Project />
      <Skills />
      <Education />
      <Footer />
    </>
  )
}

export default App
