import React from 'react'
import Hero from '../components/Hero'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'
import Testimonials from '../components/Testimonials'
import PortfolioGrid from '../components/PortfolioGrid'
import { faqs } from '../data/faqs'
import { motion } from 'framer-motion'

export default function Home(){
  React.useEffect(()=>{document.title = 'Online Print Solution - Home'}, [])
  return (
    <main>
      <Hero />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Our Services" subtitle="Comprehensive printing and branding solutions" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map(s=> <ServiceCard key={s.id} title={s.title} description={s.description} icon={<div className="text-2xl">🎨</div>} />)}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Portfolio" subtitle="Selected works" />
          <PortfolioGrid />
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Testimonials" />
          <Testimonials />
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle title="Frequently Asked Questions" />
          <div className="space-y-4">
            {faqs.map(f=> (
              <motion.div key={f.id} className="p-4 border rounded-md">
                <div className="font-semibold">{f.q}</div>
                <div className="text-sm text-gray-500 mt-2">{f.a}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
