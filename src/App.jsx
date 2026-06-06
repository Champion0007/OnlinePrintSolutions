import React, { Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import useScrollToTop from './hooks/useScrollToTop'
import { motion, AnimatePresence } from 'framer-motion'

const Home = React.lazy(()=>import('./pages/Home'))
const Services = React.lazy(()=>import('./pages/Services'))
const Portfolio = React.lazy(()=>import('./pages/Portfolio'))
const ServiceDetail = React.lazy(()=>import('./pages/ServiceDetail'))
const Quote = React.lazy(()=>import('./pages/Quote'))
const About = React.lazy(()=>import('./pages/About'))
const Contact = React.lazy(()=>import('./pages/Contact'))

function App(){
  const location = useLocation()
  useScrollToTop()
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <AnimatePresence mode="wait">
        <Suspense fallback={<div className="pt-28">Loading...</div>}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home/></PageWrapper>} />
            <Route path="/services" element={<PageWrapper><Services/></PageWrapper>} />
            <Route path="/portfolio" element={<PageWrapper><Portfolio/></PageWrapper>} />
            <Route path="/service/:id" element={<PageWrapper><ServiceDetail/></PageWrapper>} />
            <Route path="/quote" element={<PageWrapper><Quote/></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About/></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact/></PageWrapper>} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      <Footer />
    </div>
  )
}

function PageWrapper({children}){
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.4}}>
      {children}
    </motion.div>
  )
}

export default App
