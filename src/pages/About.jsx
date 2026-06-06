import React from 'react'
import SectionTitle from '../components/SectionTitle'
import { motion } from 'framer-motion'

export default function About(){
  React.useEffect(()=>document.title='About Us - Online Print Solution', [])
  return (
    <div className="pt-28 pb-12 max-w-5xl mx-auto px-6">
      <SectionTitle title="About Online Print Solution" subtitle="Our story and mission" />
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <p className="text-gray-600">We combine industry experience with modern technology to provide premium printing services for businesses of all sizes. Our team focuses on quality, sustainability, and timely delivery.</p>
          <div className="mt-6">
            <h4 className="font-semibold">Vision</h4>
            <p className="text-gray-600">To be the trusted print partner for growing brands.</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Our Team</h4>
          <div className="mt-3 space-y-3">
            <div className="p-3 bg-white rounded shadow">Jane Doe — CEO</div>
            <div className="p-3 bg-white rounded shadow">Raj Patel — Head of Production</div>
            <div className="p-3 bg-white rounded shadow">Maria Lopez — Design Lead</div>
          </div>
        </div>
      </div>
    </div>
  )
}
