import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { testimonials } from '../data/testimonials'
import { motion } from 'framer-motion'

export default function Testimonials(){
  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h3 className="text-xl font-semibold mb-6 text-center">What our clients say</motion.h3>
        <Swiper slidesPerView={1} spaceBetween={20} className="!pb-8">
          {testimonials.map(t=> (
            <SwiperSlide key={t.id}>
              <motion.div className="bg-white p-6 rounded-lg shadow-md text-center">
                <p className="text-gray-600">“{t.quote}”</p>
                <div className="mt-4 font-semibold">{t.name}</div>
                <div className="text-sm text-gray-400">{t.role}</div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
