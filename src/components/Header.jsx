import React from 'react'

const Header = ()=>{

  return(

<div className="bg-gray-900 py-6 px-8 shadow-md flex justify-between">
      
    {/* Left side: title */}

    <h1 className="text-3xl font-extrabold text-white tracking-tight">
    <span className="text-cyan-400 px-2">Ashutosh Tripathy</span> | Web Developer
    </h1>

    {/* Right side: navigation links */}

    <div className="flex space-x-8 text-white font-extrabold text-2xl">
        <a className=" hover:text-cyan-400 transition-colors duration-300" href="/"> Home </a>

        <a className=" hover:text-cyan-400 transition-colors duration-300" href="/about"> About </a>

        <a className=" hover:text-cyan-400 transition-colors duration-300" href="/projects"> Projects </a>

        <a className=" hover:text-cyan-400 transition-colors duration-300" href="/contact"> Contact </a>
    </div>

</div>
  )
}

export default Header