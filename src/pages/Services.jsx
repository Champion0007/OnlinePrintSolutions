import React, { useEffect } from 'react'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'
import { motion } from 'framer-motion'

export default function Services() {
  useEffect(() => {
    document.title = 'Services - Online Print Solution'
  }, [])

  return (
    <div className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Our Services"
          subtitle="Tailored solutions for every printing need"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <ServiceCard
                title={service.title}
                description={service.description}
                icon={<div className="text-3xl">🖨️</div>}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}