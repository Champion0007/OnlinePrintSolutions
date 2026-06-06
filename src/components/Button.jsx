import React from 'react'
import { motion } from 'framer-motion'

export default function Button({children, className='', ...props}){
  return (
    <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.98}} className={`inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-md shadow ${className}`} {...props}>
      {children}
    </motion.button>
  )
}
