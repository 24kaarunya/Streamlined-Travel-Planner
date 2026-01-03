import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Plus, ArrowLeft } from 'lucide-react'

export default function TripPlanner({ user }) {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [tripTitle, setTripTitle] = useState('')
  const [sections, setSections] = useState([
    {
      id: 1,
      title: 'Section 1',
      description: 'All the necessary information about this section.\nThis can be anything like travel section, hotel or any other activity',
      dateRange: '',
      budgetLabel: ''
    },
    {
      id: 2,
      title: 'Section 2',
      description: 'All the necessary information about this section.\nThis can be anything like travel section, hotel or any other activity',
      dateRange: '',
      badge: '',
      budgetLabel: 'Budget of this section'
    },
    {
      id: 3,
      title: 'Section 3',
      description: 'All the necessary information about this section.\nThis can be anything like travel section, hotel or any other activity',
      dateRange: '',
      badge: '',
      budgetLabel: 'Budget of this section'
    }
  ])

  const addSection = () => {
    const newSection = {
      id: sections.length + 1,
      title: `Section ${sections.length + 1}`,
      description: 'All the necessary information about this section.\nThis can be anything like travel section, hotel or any other activity',
      dateRange: '',
      badge: '',
      budgetLabel: 'Budget of this section'
    }
    setSections([...sections, newSection])
  }

  const updateSection = (id, field, value) => {
    setSections(sections.map(section => 
      section.id === id ? { ...section, [field]: value } : section
    ))
  }

  const handleBuildTrip = () => {
    // Save to localStorage for profile to access
    const savedTrips = JSON.parse(localStorage.getItem('preplannedTrips') || '[]')
    const newTrip = {
      id: Date.now(),
      title: tripTitle || `Trip ${savedTrips.length + 1}`,
      destination: 'Custom Destination',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
      startDate: sections[0]?.dateRange?.split(' to ')[0] || new Date().toISOString().split('T')[0],
      endDate: sections[0]?.dateRange?.split(' to ')[1] || new Date().toISOString().split('T')[0],
      sections: sections
    }
    
    savedTrips.push(newTrip)
    localStorage.setItem('preplannedTrips', JSON.stringify(savedTrips))
    
    alert('Trip built successfully! You can view it in your profile.')
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-black border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-gray-400 hover:text-white transition">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl font-bold text-white">GlobeTrotter</h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white">Build Itinerary</h2>
          <div className="flex gap-4">
            <button
              onClick={() => navigate(`/itinerary/${id}`)}
              className="px-6 py-3 bg-transparent border-2 border-gray-600 text-white rounded-lg hover:border-gray-400 transition font-semibold"
            >
              View Itinerary
            </button>
            <button
              onClick={handleBuildTrip}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition font-semibold"
            >
              Build Trip
            </button>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section.id} className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-6">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-3">{section.title}:</h3>
                <p className="text-gray-400 text-sm whitespace-pre-line">{section.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Date Range */}
                <div>
                  <input
                    type="text"
                    value={section.dateRange}
                    onChange={(e) => updateSection(section.id, 'dateRange', e.target.value)}
                    className="w-full bg-transparent border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
                    placeholder="Date Range: xxx to yyy"
                  />
                </div>

                {/* Badge or Budget */}
                <div>
                  <input
                    type="text"
                    value={section.budgetLabel}
                    onChange={(e) => updateSection(section.id, 'budgetLabel', e.target.value)}
                    className="w-full bg-transparent border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition"
                    placeholder="Budget of this section"
                  />
                </div>
              </div>
            </div>
          ))}

          {/* Add Section Button */}
          <div className="flex justify-center pt-4">
            <button
              onClick={addSection}
              className="flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-gray-600 rounded-xl text-white hover:border-blue-500 hover:bg-blue-500/10 transition font-semibold text-lg"
            >
              <Plus className="w-6 h-6" />
              Add another Section
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
