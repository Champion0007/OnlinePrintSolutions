import React from 'react'
import { projects } from '../data/portfolio'
import { motion } from 'framer-motion'

export default function PortfolioGrid(){
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {projects.map(p=> (
        <motion.div whileHover={{scale:1.02}} key={p.id} className="rounded overflow-hidden shadow-md bg-white">
          <img src={p.img} alt={p.title} className="w-full h-40 object-cover" />
          <div className="p-3">
            <div className="font-semibold">{p.title}</div>
            <div className="text-sm text-gray-500">{p.category}</div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
