import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import About from './components/About'
import Home from './components/Home'
import Projects from './components/Projects'
import Contact from './components/Contact'

const App = ()=>{

  return(
    <div>
    <Header/>

    <Routes>
       <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/projects' element={<Projects/>}/>
        <Route path='/contact' element={<Contact/>}/>
    </Routes>

    </div>
    
  )
}

export default App