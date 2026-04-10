import React from "react"

const Home = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-4 
      bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      
      {/* Profile Photo */}
      <img
        src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png" 
        alt="Ashutosh Tripathy"
        className="w-40 h-40 rounded-full object-cover shadow-2xl mb-6 border-4 border-cyan-400"
      />

      {/* Name */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-3 tracking-tight">
        <span className="text-cyan-400">Ashutosh Tripathy</span>
      </h1>

      {/* Role */}
      <h2 className="text-xl md:text-2xl font-semibold text-gray-300 max-w-2xl leading-relaxed">
        Frontend Developer | Crafting Modern, Responsive Web Experiences
      </h2>

      {/* Subtle accent line */}
      <div className="w-24 h-1 bg-cyan-400 mt-6 rounded-full"></div>
    </section>
  )
}

export default Home
