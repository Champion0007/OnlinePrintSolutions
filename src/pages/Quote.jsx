import React, { useEffect, useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import { motion } from 'framer-motion'

export default function Quote() {
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    document.title = 'Request a Quote - Online Print Solution'
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess(true)
  }

  return (
    <div className="pt-28 pb-12 max-w-3xl mx-auto px-6">
      <SectionTitle
        title="Request a Quote"
        subtitle="Tell us about your project"
      />

      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow space-y-4"
      >
        <div>
          <label className="text-sm">Name</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2 mt-1 bg-white text-black"
            required
          />
        </div>

        <div>
          <label className="text-sm">Email</label>
          <input
            type="email"
            className="w-full border rounded px-3 py-2 mt-1 bg-white text-black"
            required
          />
        </div>

        <div>
          <label className="text-sm">Service</label>
          <select className="w-full border rounded px-3 py-2 mt-1 bg-white text-black">
            <option>Digital Printing</option>
            <option>Packaging</option>
            <option>Banner Printing</option>
          </select>
        </div>

        <div>
          <label className="text-sm">Quantity</label>
          <input
            type="number"
            className="w-full border rounded px-3 py-2 mt-1 bg-white text-black"
          />
        </div>

        <div>
          <label className="text-sm">Upload Files</label>
          <input
            type="file"
            className="w-full mt-1 bg-white text-black"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-orange-500 text-white px-4 py-2 rounded"
          >
            Submit
          </button>

          <button
            type="reset"
            className="px-4 py-2 border rounded"
          >
            Reset
          </button>
        </div>

        {success && (
          <div className="p-3 bg-green-50 text-green-700 rounded">
            Thanks! Your request has been submitted.
            We'll contact you shortly.
          </div>
        )}
      </motion.form>
    </div>
  )
}