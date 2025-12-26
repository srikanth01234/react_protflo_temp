import { nav } from 'framer-motion/client'
import React from 'react'

const Navbar = () => {
  return (
    <nav className='sticky w-full h-24 top-0 z-50 bg-black/50 backdrop-blur-sm ' >
        <div className=' mx-auto px-6 py-4 flex items-center justify-between' >
            <div className='flex items-center text-xl font-bold text-white cursor-pointer' >
                <img className='w-20 h-20' src="../src/assets/logo.png" alt="" />
                <span className='-ml-1 flex' >Srikanth M</span>
            </div>
            <ul className='hidden md:flex space-x-8 text-gray-300 font-medium' >
                <li  onClick={() =>
    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
    })
  } className="hover:text-white cursor-pointer" >Home</li>
                <li  onClick={() =>
    document.getElementById("skill")?.scrollIntoView({
      behavior: "smooth",
    })
  } className="hover:text-white cursor-pointer" >Skills</li>
                <li  onClick={() =>
    document.getElementById("project")?.scrollIntoView({
      behavior: "smooth",
    })
  } className="hover:text-white cursor-pointer" >Projects</li>
                <li  onClick={() =>
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    })
  } className="hover:text-white cursor-pointer" >Contact</li>
            </ul>

        <div className='hidden md:block' >
            <a href=""
             target="_blank"
  rel="noopener noreferrer"
            className='px-5 py-2 rounded-full bg-orange-500 font-medium hover:bg-orange-600 transition'
            >
                <span className=' text-neutral-50 hover:text-neutral-900 transition:1 ' > Resume </span>
            </a>
        </div>
    <div className='md:hidden text-white text-2xl cursor-pointer' >
     ☰
    </div>
        </div>
    </nav>
  )
}

export default Navbar