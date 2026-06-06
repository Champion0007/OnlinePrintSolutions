import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { motion } from 'framer-motion'

import 'swiper/css'
import 'swiper/css/pagination'

// Import images correctly for Vite
import hero1 from '../assets/hero1.jpg'
import hero2 from '../assets/hero2.jpg'

export default function Hero() {
  return (
    <section className="pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-5xl font-poppins font-bold leading-tight">
              Premium Printing & Branding Solutions
            </h1>

            <p className="mt-4 text-gray-600">
              Fast, reliable and high-quality print services for businesses
              and brands. From business cards to custom packaging.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="/quote"
                className="bg-orange-500 text-white px-5 py-3 rounded-md shadow hover:opacity-95"
              >
                Request a Quote
              </a>

              <a
                href="/contact"
                className="text-gray-700 px-5 py-3 rounded-md border"
              >
                Contact Sales
              </a>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              Trusted by brands across industries for consistency and speed.
            </div>
          </motion.div>

          <div>
            <Swiper
              modules={[Autoplay, Pagination]}
              pagination={{ clickable: true }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              className="rounded-lg overflow-hidden shadow-lg"
            >
              <SwiperSlide>
                <div className="h-64 md:h-80">
                  <img
                    src={hero1}
                    alt="Printing Solutions"
                    className="object-cover h-full w-full"
                  />
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="h-64 md:h-80">
                  <img
                    src={hero2}
                    alt="Branding Solutions"
                    className="object-cover h-full w-full"
                  />
                </div>
              </SwiperSlide>
            </Swiper>
          </div>

        </div>
      </div>
    </section>
  )
}