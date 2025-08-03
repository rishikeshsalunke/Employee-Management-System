import React from 'react'
import { Link } from 'react-router-dom';


const Navbar = ({ onLogout }) => {
  return (
     <div className="flex bg-slate-800/80 backdrop-blur-md h-20 px-10 items-center w-full shadow-xl">
      <h2 className="text-4xl md:text-4xl font-bold text-emerald-400">🧑‍💻 Employee Service</h2>
      <div className="space-x-6 ml-auto">
        <Link className="text-2xl hover:text-emerald-300" to="/">Home</Link>
        <Link className="text-2xl hover:text-emerald-300" to="/about">About</Link>
         <button 
          onClick={onLogout} 
          className="text-2xl hover:text-emerald-300"
        >
          LogOut
        </button>
      </div>
    </div>
  )
}

export default Navbar