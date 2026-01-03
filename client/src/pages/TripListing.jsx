import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Search, SlidersHorizontal, Filter, User, ArrowLeft } from 'lucide-react'

export default function TripListing({ user }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showGroupByMenu, setShowGroupByMenu] = useState(false)
  const [showFilterMenu, setShowFilterMenu] = useState(false)
  const [showSortByMenu, setShowSortByMenu] = useState(false)
  const [selectedGroupBy, setSelectedGroupBy] = useState('Status')
  const [selectedFilter, setSelectedFilter] = useState('All Trips')
  const [selectedSortBy, setSelectedSortBy] = useState('Recent')

  const ongoingTrips = [
    {
      id: 1,
      title: 'European Adventure',
      destination: 'Paris, Rome, Barcelona',
      startDate: '2026-01-05',
      endDate: '2026-01-15',
      status: 'ongoing',
      budget: 5000
    }
  ]

  const upcomingTrips = [
    {
      id: 2,
      title: 'Asian Discovery',
      destination: 'Tokyo, Seoul, Bangkok',
      startDate: '2026-02-10',
      endDate: '2026-02-25',
      status: 'upcoming',
      budget: 4000
    }
  ]

  const completedTrips = [
    {
      id: 3,
      title: 'South American Journey',
      destination: 'Rio, Buenos Aires',
      startDate: '2025-12-01',
      endDate: '2025-12-15',
      status: 'completed',
      budget: 3500
    },
    {
      id: 4,
      title: 'African Safari',
      destination: 'Kenya, Tanzania',
      startDate: '2025-11-10',
      endDate: '2025-11-20',
      status: 'completed',
      budget: 6000
    }
  ]

  // Combine all trips
  let allTrips = [...ongoingTrips, ...upcomingTrips, ...completedTrips]

  // Apply search filter
  if (searchQuery) {
    allTrips = allTrips.filter(trip =>
      trip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.destination.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  // Apply status filter
  if (selectedFilter !== 'All Trips') {
    allTrips = allTrips.filter(trip => trip.status === selectedFilter.toLowerCase())
  }

  // Apply sorting
  if (selectedSortBy === 'Title') {
    allTrips = allTrips.sort((a, b) => a.title.localeCompare(b.title))
  } else if (selectedSortBy === 'Budget (High to Low)') {
    allTrips = allTrips.sort((a, b) => b.budget - a.budget)
  } else if (selectedSortBy === 'Budget (Low to High)') {
    allTrips = allTrips.sort((a, b) => a.budget - b.budget)
  } else {
    allTrips = allTrips.sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
  }

  // Group trips
  let groupedTrips = {}
  if (selectedGroupBy === 'Status') {
    groupedTrips = {
      'Ongoing': allTrips.filter(t => t.status === 'ongoing'),
      'Upcoming': allTrips.filter(t => t.status === 'upcoming'),
      'Completed': allTrips.filter(t => t.status === 'completed')
    }
  } else if (selectedGroupBy === 'Budget') {
    groupedTrips = {
      'High Budget (₹5L+)': allTrips.filter(t => t.budget >= 5000),
      'Medium Budget (₹3L-₹5L)': allTrips.filter(t => t.budget >= 3000 && t.budget < 5000),
      'Low Budget (<₹3L)': allTrips.filter(t => t.budget < 3000)
    }
  } else {
    groupedTrips = { 'All Trips': allTrips }
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-black border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white transition">
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </Link>
            <div className="w-px h-6 bg-gray-600"></div>
            <span className="text-xl font-bold text-white">GlobeTrotter</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trips..."
                className="w-full bg-transparent border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-gray-400 focus:outline-none transition"
              />
            </div>
            
            <div className="relative">
              <button 
                onClick={() => {
                  setShowGroupByMenu(!showGroupByMenu)
                  setShowFilterMenu(false)
                  setShowSortByMenu(false)
                }}
                className="px-6 py-3 bg-transparent border-2 border-gray-600 rounded-lg text-white hover:border-gray-400 transition flex items-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Group by: {selectedGroupBy}
              </button>
              {showGroupByMenu && (
                <div className="absolute top-full mt-2 bg-gray-800 border-2 border-gray-600 rounded-lg p-2 min-w-[200px] z-10">
                  {['Status', 'Budget', 'None'].map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedGroupBy(option)
                        setShowGroupByMenu(false)
                      }}
                      className={`w-full text-left px-4 py-2 rounded text-white hover:bg-gray-700 transition ${
                        selectedGroupBy === option ? 'bg-gray-700' : ''
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="relative">
              <button 
                onClick={() => {
                  setShowFilterMenu(!showFilterMenu)
                  setShowGroupByMenu(false)
                  setShowSortByMenu(false)
                }}
                className="px-6 py-3 bg-transparent border-2 border-gray-600 rounded-lg text-white hover:border-gray-400 transition flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                Filter: {selectedFilter}
              </button>
              {showFilterMenu && (
                <div className="absolute top-full mt-2 bg-gray-800 border-2 border-gray-600 rounded-lg p-2 min-w-[200px] z-10">
                  {['All Trips', 'Ongoing', 'Upcoming', 'Completed'].map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedFilter(option)
                        setShowFilterMenu(false)
                      }}
                      className={`w-full text-left px-4 py-2 rounded text-white hover:bg-gray-700 transition ${
                        selectedFilter === option ? 'bg-gray-700' : ''
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="relative">
              <button 
                onClick={() => {
                  setShowSortByMenu(!showSortByMenu)
                  setShowGroupByMenu(false)
                  setShowFilterMenu(false)
                }}
                className="px-6 py-3 bg-transparent border-2 border-gray-600 rounded-lg text-white hover:border-gray-400 transition"
              >
                Sort by: {selectedSortBy}
              </button>
              {showSortByMenu && (
                <div className="absolute top-full mt-2 bg-gray-800 border-2 border-gray-600 rounded-lg p-2 min-w-[220px] z-10">
                  {['Recent', 'Title', 'Budget (High to Low)', 'Budget (Low to High)'].map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedSortBy(option)
                        setShowSortByMenu(false)
                      }}
                      className={`w-full text-left px-4 py-2 rounded text-white hover:bg-gray-700 transition ${
                        selectedSortBy === option ? 'bg-gray-700' : ''
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Trips */}
        {Object.keys(groupedTrips).map(groupKey => (
          groupedTrips[groupKey].length > 0 && (
            <div key={groupKey} className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">{groupKey}</h2>
              <div className="space-y-4">
                {groupedTrips[groupKey].map(trip => (
                  <div
                    key={trip.id}
                    onClick={() => navigate(`/trip/${trip.id}`)}
                    className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-6 hover:border-gray-500 transition cursor-pointer"
                  >
                    <h3 className="text-xl font-bold text-white mb-2">{trip.title}</h3>
                    <p className="text-gray-400 mb-2">{trip.destination}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{trip.startDate} to {trip.endDate}</span>
                      <span>•</span>
                      <span>Budget: ${trip.budget}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  )
}
