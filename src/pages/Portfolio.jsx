import React, { useEffect } from 'react'
import SectionTitle from '../components/SectionTitle'
import PortfolioGrid from '../components/PortfolioGrid'

export default function Portfolio() {
  useEffect(() => {
    document.title = 'Portfolio - Online Print Solution'
  }, [])

  return (
    <div className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Portfolio"
          subtitle="Selected projects and mockups"
        />

        <PortfolioGrid />
      </div>
    </div>
  )
}