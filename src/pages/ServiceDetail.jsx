import React from 'react'
import SectionTitle from '../components/SectionTitle'
import { useParams } from 'react-router-dom'

export default function ServiceDetail(){
  const { id } = useParams()
  React.useEffect(()=>document.title=`${id} - Service - Online Print Solution`, [id])
  return (
    <div className="pt-28 pb-12 max-w-4xl mx-auto px-6">
      <SectionTitle title={`Service: ${id.replace('-', ' ')}`} />
      <p className="text-gray-600">Detailed information about {id} including materials, finishes, and pricing. Contact us for a tailored quote.</p>
      <div className="mt-6 bg-white p-6 rounded shadow">
        <h4 className="font-semibold mb-2">Materials & Finishes</h4>
        <ul className="list-disc list-inside text-sm text-gray-600">
          <li>Coated and uncoated paper stocks</li>
          <li>Matte and gloss lamination</li>
          <li>Foil stamping and embossing options</li>
        </ul>
      </div>
    </div>
  )
}
