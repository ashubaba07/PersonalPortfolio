import React from 'react'

import { Link } from 'react-router-dom'

const About = ()=>{

  return(
    <div className="min-h-screen flex items-center justify-center ">
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 max-w-5xl">

        <img className="w-90 h-90 rounded-full"
        src="/raw.jpg"
        alt="Ashutosh Tripathy"/>

        <div className="flex flex-col items-center md:items-start text-center md:text-left">

        <h1 className="text-6xl text-cyan-400 font-extrabold tracking-tight mt-10">Hello</h1>
        <p className="text-2xl text-black font-bold mt-2">A Bit About Me</p>
        <p className="text-black">Hey there! I’m Ashutosh Tripathy, a passionate learner and creative builder
          who loves turning ideas into digital reality.
          Whether it’s designing a sleek landing page, crafting logic in JavaScript, 
          or experimenting with Tailwind to make layouts come alive
          Every day, I push myself to learn something new — not just to code better,
          but to think better. My journey is all about growth, curiosity,
          and creating projects that not only work but feel right.</p>
        
      <div className="flex gap-6 mt-10">
       <Link to = "/"
        className= "w-30 h-30 font-bold text-xl flex items-center justify-center border-1 border-black text-black rounded-full bg-yellow-400 hover:bg-cyan-500 transition ">
          Home
        </Link>

        <Link to = "/Projects"
        className= "w-30 h-30 font-bold text-xl flex items-center justify-center border-1 border-black text-black rounded-full bg-red-600 hover:bg-cyan-500 transition">
          Projects
        </Link>

        <Link to = "/Contact"
        className= "w-30 h-30 font-bold text-xl flex items-center justify-center border-1 border-black text-black rounded-full bg-fuchsia-700 hover:bg-cyan-500 transition">
          Contacts
        </Link>
      </div>

    </div>

    </div>

      </div>
  )
}

export default About