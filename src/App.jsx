import React from 'react'
import Navbar from './Components/NavBar/NavBar'
import './index.css'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Education from './Components/Education/Education'
import Projects from './Components/Projects/Projects'
import Certification from './Components/Certification/Certification'
import Contact from './Components/Contact/Contact'
const App = () => {
  return (
    <div>
<Navbar />
<main>
  <Home/>
  <About/>
  <Education/>
  <Projects/>
  <Certification/>
  <Contact/>
</main>
    </div>
  )
}

export default App