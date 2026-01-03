import React, { useState } from 'react'
import { Search, Filter, SlidersHorizontal, User, ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export default function CityDiscovery({ user }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('Paragliding')
  const [showGroupByMenu, setShowGroupByMenu] = useState(false)
  const [showFilterMenu, setShowFilterMenu] = useState(false)
  const [showSortByMenu, setShowSortByMenu] = useState(false)
  const [selectedGroupBy, setSelectedGroupBy] = useState('None')
  const [selectedFilter, setSelectedFilter] = useState('All Locations')
  const [selectedSortBy, setSelectedSortBy] = useState('Relevance')

  const searchResults = [
    { id: 1, title: 'Paragliding in Swiss Alps', details: 'Option and its details', location: 'Switzerland', type: 'Adventure', price: 250, region: 'Europe' },
    { id: 2, title: 'Beach Paragliding', details: 'Option and its details', location: 'Bali', type: 'Adventure', price: 150, region: 'Asia' },
    { id: 3, title: 'Mountain Adventure', details: 'Option and its details', location: 'Nepal', type: 'Adventure', price: 200, region: 'Asia' },
    { id: 4, title: 'Desert Paragliding', details: 'Option and its details', location: 'Dubai', type: 'Adventure', price: 300, region: 'Asia' },
    { id: 5, title: 'Coastal Flight', details: 'Option and its details', location: 'California', type: 'Adventure', price: 180, region: 'North America' },
    { id: 6, title: 'Valley Experience', details: 'Option and its details', location: 'New Zealand', type: 'Adventure', price: 220, region: 'Oceania' },
    { id: 7, title: 'Sunset Paragliding', details: 'Option and its details', location: 'Turkey', type: 'Adventure', price: 170, region: 'Europe' }
  ]

  // Filter results
  let filteredResults = [...searchResults]

  // Apply search filter
  if (searchQuery) {
    filteredResults = filteredResults.filter(result =>
      result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.location.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  // Apply region filter
  if (selectedFilter !== 'All Locations') {
    filteredResults = filteredResults.filter(result => result.region === selectedFilter)
  }

  // Apply sorting
  if (selectedSortBy === 'Price (Low to High)') {
    filteredResults = filteredResults.sort((a, b) => a.price - b.price)
  } else if (selectedSortBy === 'Price (High to Low)') {
    filteredResults = filteredResults.sort((a, b) => b.price - a.price)
  } else if (selectedSortBy === 'Name (A-Z)') {
    filteredResults = filteredResults.sort((a, b) => a.title.localeCompare(b.title))
  }

  // Group results
  let groupedResults = {}
  if (selectedGroupBy === 'Location') {
    filteredResults.forEach(result => {
      if (!groupedResults[result.location]) {
        groupedResults[result.location] = []
      }
      groupedResults[result.location].push(result)
    })
  } else if (selectedGroupBy === 'Region') {
    filteredResults.forEach(result => {
      if (!groupedResults[result.region]) {
        groupedResults[result.region] = []
      }
      groupedResults[result.region].push(result)
    })
  } else {
    groupedResults['All Results'] = filteredResults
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
        {/* Page Heading */}
        <h1 className="text-4xl font-bold text-white mb-8">Activities</h1>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search activities..."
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
                  {['None', 'Location', 'Region'].map(option => (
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
                  {['All Locations', 'Europe', 'Asia', 'North America', 'Oceania'].map(option => (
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
                  {['Relevance', 'Name (A-Z)', 'Price (Low to High)', 'Price (High to Low)'].map(option => (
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

        {/* Results Section */}
        <div className="relative">
          <h2 className="text-2xl font-bold text-white mb-4">Results</h2>
          
          {Object.keys(groupedResults).map(groupKey => (
            groupedResults[groupKey].length > 0 && (
              <div key={groupKey} className="mb-8">
                {selectedGroupBy !== 'None' && (
                  <h3 className="text-xl font-semibold text-gray-400 mb-4">{groupKey}</h3>
                )}
                <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-6">
                  <div className="space-y-4">
                    {groupedResults[groupKey].map(result => (
                      <div
                        key={result.id}
                        onClick={() => navigate(`/activity/${result.id}`)}
                        className="bg-gray-800 border-2 border-gray-600 rounded-xl p-6 hover:border-gray-500 transition cursor-pointer group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition">
                              {result.title}
                            </h3>
                            <p className="text-gray-400 text-sm">
                              📍 {result.location}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-white">₹{result.price}</p>
                            <p className="text-xs text-gray-500">per person</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  )
}
