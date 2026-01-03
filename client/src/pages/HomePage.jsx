import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Globe2, MapPin, ArrowRight, SlidersHorizontal } from 'lucide-react'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('all')
  const [showGroupByMenu, setShowGroupByMenu] = useState(false)
  const [showFilterMenu, setShowFilterMenu] = useState(false)
  const [showSortByMenu, setShowSortByMenu] = useState(false)
  const [selectedGroupBy, setSelectedGroupBy] = useState('Region')
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [selectedSortBy, setSelectedSortBy] = useState('Popular')

  const regions = [
    { id: 1, name: 'Europe', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&h=200&fit=crop' },
    { id: 2, name: 'Asia', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&h=200&fit=crop' },
    { id: 3, name: 'North America', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=300&h=200&fit=crop' },
    { id: 4, name: 'South America', image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=300&h=200&fit=crop' },
    { id: 5, name: 'Africa', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=300&h=200&fit=crop' },
    { id: 6, name: 'Oceania', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=300&h=200&fit=crop' }
  ]

  const popularDestinations = [
    { id: 1, name: 'Paris', country: 'France', region: 'Europe', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&h=200&fit=crop', popularity: 95 },
    { id: 2, name: 'Tokyo', country: 'Japan', region: 'Asia', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&h=200&fit=crop', popularity: 90 },
    { id: 3, name: 'New York', country: 'USA', region: 'North America', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=300&h=200&fit=crop', popularity: 88 },
    { id: 4, name: 'Barcelona', country: 'Spain', region: 'Europe', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=300&h=200&fit=crop', popularity: 85 },
    { id: 5, name: 'Dubai', country: 'UAE', region: 'Asia', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&h=200&fit=crop', popularity: 82 },
    { id: 6, name: 'Sydney', country: 'Australia', region: 'Oceania', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=300&h=200&fit=crop', popularity: 80 }
  ]

  // Filter destinations
  let filteredDestinations = [...popularDestinations]

  // Apply search filter
  if (searchQuery) {
    filteredDestinations = filteredDestinations.filter(dest =>
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  // Apply region filter
  if (selectedFilter !== 'All') {
    filteredDestinations = filteredDestinations.filter(dest => dest.region === selectedFilter)
  }

  // Apply sorting
  if (selectedSortBy === 'Name (A-Z)') {
    filteredDestinations = filteredDestinations.sort((a, b) => a.name.localeCompare(b.name))
  } else if (selectedSortBy === 'Name (Z-A)') {
    filteredDestinations = filteredDestinations.sort((a, b) => b.name.localeCompare(a.name))
  } else {
    filteredDestinations = filteredDestinations.sort((a, b) => b.popularity - a.popularity)
  }

  // Group destinations
  let groupedDestinations = {}
  if (selectedGroupBy === 'Region') {
    filteredDestinations.forEach(dest => {
      if (!groupedDestinations[dest.region]) {
        groupedDestinations[dest.region] = []
      }
      groupedDestinations[dest.region].push(dest)
    })
  } else if (selectedGroupBy === 'Country') {
    filteredDestinations.forEach(dest => {
      if (!groupedDestinations[dest.country]) {
        groupedDestinations[dest.country] = []
      }
      groupedDestinations[dest.country].push(dest)
    })
  } else {
    groupedDestinations['All Destinations'] = filteredDestinations
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Globe2 className="w-8 h-8 text-primary-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                GlobeTrotter
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/auth" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Banner Section */}
      <section className="bg-gradient-to-r from-primary-600 to-accent-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="relative h-64 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=400&fit=crop" 
              alt="Travel Banner" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/70 to-accent-900/70 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-5xl font-bold mb-4">Discover Your Next Adventure</h1>
                <p className="text-xl text-primary-100">Explore amazing destinations worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white rounded-xl shadow-xl p-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div className="relative">
              <button 
                onClick={() => {
                  setShowGroupByMenu(!showGroupByMenu)
                  setShowFilterMenu(false)
                  setShowSortByMenu(false)
                }}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition flex items-center gap-2 whitespace-nowrap"
              >
                <SlidersHorizontal className="w-5 h-5" />
                Group by: {selectedGroupBy}
              </button>
              {showGroupByMenu && (
                <div className="absolute top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-[200px] z-10">
                  {['Region', 'Country', 'None'].map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedGroupBy(option)
                        setShowGroupByMenu(false)
                      }}
                      className={`w-full text-left px-4 py-2 rounded hover:bg-gray-100 transition ${
                        selectedGroupBy === option ? 'bg-gray-100' : ''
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
                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition flex items-center gap-2 whitespace-nowrap"
              >
                <Filter className="w-5 h-5" />
                Filter: {selectedFilter}
              </button>
              {showFilterMenu && (
                <div className="absolute top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-[200px] z-10">
                  {['All', 'Europe', 'Asia', 'North America', 'South America', 'Africa', 'Oceania'].map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedFilter(option)
                        setShowFilterMenu(false)
                      }}
                      className={`w-full text-left px-4 py-2 rounded hover:bg-gray-100 transition ${
                        selectedFilter === option ? 'bg-gray-100' : ''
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
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition whitespace-nowrap"
              >
                Sort by: {selectedSortBy}
              </button>
              {showSortByMenu && (
                <div className="absolute top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-[200px] z-10">
                  {['Popular', 'Name (A-Z)', 'Name (Z-A)'].map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedSortBy(option)
                        setShowSortByMenu(false)
                      }}
                      className={`w-full text-left px-4 py-2 rounded hover:bg-gray-100 transition ${
                        selectedSortBy === option ? 'bg-gray-100' : ''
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
      </section>

      {/* Top Regional Selections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-8">Top Regional Selections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          {regions.map((region) => (
            <div 
              key={region.id}
              className="card overflow-hidden cursor-pointer transform hover:scale-105 transition-all"
            >
              <div className="h-32 overflow-hidden">
                <img src={region.image} alt={region.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-semibold text-gray-900">{region.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mb-6 mt-12">Popular Destinations</h3>
        {Object.keys(groupedDestinations).map(groupKey => (
          groupedDestinations[groupKey].length > 0 && (
            <div key={groupKey} className="mb-8">
              {selectedGroupBy !== 'None' && (
                <h4 className="text-xl font-semibold text-gray-700 mb-4">{groupKey}</h4>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupedDestinations[groupKey].map((destination) => (
                  <div 
                    key={destination.id}
                    className="card overflow-hidden cursor-pointer group"
                  >
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={destination.image} 
                        alt={destination.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{destination.name}</h3>
                      <p className="text-gray-600 flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {destination.country}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        ))}

        {/* Plan a Trip Button */}
        <div className="mt-12 text-center">
          <Link 
            to="/auth" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold rounded-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all"
          >
            <MapPin className="w-5 h-5" />
            Plan a Trip
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
