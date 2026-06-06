import React from 'react'
export default function SectionTitle({title, subtitle}){
  return (
    <div className="mb-6">
      <h3 className="text-2xl md:text-3xl font-semibold font-poppins">{title}</h3>
      {subtitle && <p className="text-sm text-gray-500 mt-2">{subtitle}</p>}
    </div>
  )
}
