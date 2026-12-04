import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'


import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './containers/home'
import About from './containers/about'
import Portfolio from './containers/portfolio'
import Skills from './containers/skills'
import Contact from './containers/contact'
import Resume from './containers/resume'
import Navbar from './components/navBar'

function App() {
  

  return (
    <div className='App'>
      {/* navbar  */}
      <Navbar/>
      
    <Routes>
      <Route index path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/portfolio' element={<Portfolio/>}/>
      <Route path='/skilles' element={<Skills/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/resume' element={<Resume/>}/>
     
    </Routes>
 </div>
      
    
  )
}

export default App
