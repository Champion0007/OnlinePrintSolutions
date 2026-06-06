import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiMenu, FiX, FiPhone } from 'react-icons/fi'
import { motion } from 'framer-motion'

export default function Navbar(){
  const [open, setOpen] = React.useState(false)
  return (
    <motion.header className="w-full fixed top-0 left-0 z-40 bg-white/60 backdrop-blur-md shadow-sm" initial={{y:-30, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.5}}>
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4 md:p-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-md flex items-center justify-center text-white font-bold">OPS</div>
          <div>
            <div className="font-poppins font-semibold text-lg">Online Print</div>
            <div className="text-xs text-gray-500 -mt-1">Solution</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={({isActive})=> isActive? 'text-orange-600 font-medium':'text-gray-700'}>Home</NavLink>
          <NavLink to="/services" className={({isActive})=> isActive? 'text-orange-600 font-medium':'text-gray-700'}>Services</NavLink>
          <NavLink to="/portfolio" className={({isActive})=> isActive? 'text-orange-600 font-medium':'text-gray-700'}>Portfolio</NavLink>
          <NavLink to="/quote" className={({isActive})=> isActive? 'text-orange-600 font-medium':'text-gray-700'}>Get Quote</NavLink>
          <NavLink to="/contact" className={({isActive})=> isActive? 'text-orange-600 font-medium':'text-gray-700'}>Contact</NavLink>
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+1234567890" className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-md shadow hover:shadow-lg"> <FiPhone/> <span className="text-sm">+1 234 567 890</span></a>
        </div>
        <button className="md:hidden p-2" onClick={()=>setOpen(v=>!v)} aria-label="menu">
          {open? <FiX size={22}/> : <FiMenu size={22}/>}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white shadow-md">
          <div className="flex flex-col p-4 gap-3">
            <NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink>
            <NavLink to="/services" onClick={()=>setOpen(false)}>Services</NavLink>
            <NavLink to="/portfolio" onClick={()=>setOpen(false)}>Portfolio</NavLink>
            <NavLink to="/quote" onClick={()=>setOpen(false)}>Get Quote</NavLink>
            <NavLink to="/contact" onClick={()=>setOpen(false)}>Contact</NavLink>
          </div>
        </div>
      )}
    </motion.header>
  )
}
