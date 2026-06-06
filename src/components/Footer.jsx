import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

export default function Footer(){
  return (
    <footer className="bg-gray-900 text-gray-200 py-12 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-500 rounded-md flex items-center justify-center text-white font-bold">OPS</div>
            <div>
              <div className="font-semibold">Online Print Solution</div>
              <div className="text-sm text-gray-400">Premium printing & branding</div>
            </div>
          </div>
          <p className="text-sm text-gray-400">We deliver premium print products with an emphasis on quality, speed and service.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Services</h4>
          <ul className="text-sm text-gray-400 space-y-2">
            <li><Link to="/services">Digital Printing</Link></li>
            <li><Link to="/services">Packaging</Link></li>
            <li><Link to="/services">Banners</Link></li>
            <li><Link to="/services">Branding</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-sm text-gray-400">123 Print Street, Suite 100<br/>City, State 12345</p>
          <p className="mt-2 text-sm">Phone: +1 234 567 890</p>
          <div className="flex gap-3 mt-4">
            <a className="p-2 bg-gray-800 rounded-md"><FaFacebookF/></a>
            <a className="p-2 bg-gray-800 rounded-md"><FaInstagram/></a>
            <a className="p-2 bg-gray-800 rounded-md"><FaLinkedinIn/></a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Online Print Solution — All rights reserved.</div>
    </footer>
  )
}
