import React from 'react'
import { motion } from 'framer-motion'

export default function ServiceCard({title, description, icon}){
  return (
    <motion.div whileHover={{y:-6}} className="bg-white rounded-lg p-6 shadow-md border">
      <div className="w-12 h-12 rounded-md bg-orange-50 flex items-center justify-center text-orange-500 mb-4">{icon}</div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-sm text-gray-500">{description}</p>
    </motion.div>
  )
}
