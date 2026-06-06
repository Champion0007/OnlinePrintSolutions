import React, { useEffect } from 'react'
import SectionTitle from '../components/SectionTitle'

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact - Online Print Solution'
  }, [])

  return (
    <div className="pt-28 pb-12 max-w-4xl mx-auto px-6">
      <SectionTitle
        title="Contact Us"
        subtitle="Get in touch with our team"
      />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <h4 className="font-semibold">Office</h4>

          <p className="text-sm text-gray-600 mt-2">
            123 Print Street, City, State
          </p>

          <p className="mt-3">
            Phone: +1 234 567 890
          </p>

          <p className="mt-3">
            Email: hello@onlineprint.com
          </p>

          <div className="mt-4">
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-4 py-2 rounded"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <form className="space-y-3">
            <input
              type="text"
              className="w-full border px-3 py-2 rounded bg-white text-black"
              placeholder="Your name"
            />

            <input
              type="email"
              className="w-full border px-3 py-2 rounded bg-white text-black"
              placeholder="Email"
            />

            <textarea
              className="w-full border px-3 py-2 rounded bg-white text-black"
              rows={5}
              placeholder="Message"
            />

            <button
              type="submit"
              className="bg-orange-500 text-white px-4 py-2 rounded"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}