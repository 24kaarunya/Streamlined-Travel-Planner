import React, { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, Filter, ChevronDown, Plus, ArrowLeft } from 'lucide-react'

export default function ItineraryView({ user }) {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const isReadOnly = searchParams.get('readonly') === 'true'
  const [searchQuery, setSearchQuery] = useState('')
  const [showGroupByMenu, setShowGroupByMenu] = useState(false)
  const [showFilterMenu, setShowFilterMenu] = useState(false)
  const [showSortByMenu, setShowSortByMenu] = useState(false)
  const [selectedGroupBy, setSelectedGroupBy] = useState('Day')
  const [selectedFilter, setSelectedFilter] = useState('All Activities')
  const [selectedSortBy, setSelectedSortBy] = useState('Order')

  const days = [
    {
      day: 1,
      label: 'Day 1',
      activities: [
        { 
          id: 1, 
          type: 'Physical Activity', 
          description: 'Morning hike at mountains', 
          expense: 50,
          category: 'Outdoor'
        },
        { 
          id: 2, 
          type: 'Sightseeing', 
          description: 'City tour around Paris', 
          expense: 75,
          category: 'Culture'
        },
        { 
          id: 3, 
          type: 'Sightseeing', 
          description: 'Museum visit - Louvre', 
          expense: 30,
          category: 'Culture'
        }
      ]
    },
    {
      day: 2,
      label: 'Day 2',
      activities: [
        { 
          id: 4, 
          type: 'Physical Activity', 
          description: 'Beach activities and swimming', 
          expense: 40,
          category: 'Outdoor'
        },
        { 
          id: 5, 
          type: 'Dining', 
          description: 'Lunch at French restaurant', 
          expense: 60,
          category: 'Food'
        },
        { 
          id: 6, 
          type: 'Shopping', 
          description: 'Shopping at Champs-Élysées', 
          expense: 100,
          category: 'Shopping'
        }
      ]
    }
  ]

  // Filter and sort days
  let filteredDays = days.map(day => ({
    ...day,
    activities: day.activities.filter(activity => {
      // Search filter
      const matchesSearch = searchQuery === '' || 
        activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.type.toLowerCase().includes(searchQuery.toLowerCase())
      
      // Category filter
      const matchesFilter = selectedFilter === 'All Activities' || 
        activity.category === selectedFilter
      
      return matchesSearch && matchesFilter
    })
  })).filter(day => day.activities.length > 0) // Remove days with no activities

  // Apply sorting
  filteredDays = filteredDays.map(day => ({
    ...day,
    activities: [...day.activities].sort((a, b) => {
      if (selectedSortBy === 'Expense (High to Low)') {
        return b.expense - a.expense
      } else if (selectedSortBy === 'Expense (Low to High)') {
        return a.expense - b.expense
      } else if (selectedSortBy === 'Type') {
        return a.type.localeCompare(b.type)
      }
      return 0 // Order (default)
    })
  }))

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
        <h1 className="text-4xl font-bold text-white mb-8">Itinerary</h1>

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
                  {['Day', 'Type', 'Category'].map(option => (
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
                  {['All Activities', 'Outdoor', 'Culture', 'Food', 'Shopping'].map(option => (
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
                  {['Order', 'Expense (High to Low)', 'Expense (Low to High)', 'Type'].map(option => (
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

        {/* Itinerary Section */}
        <div className="relative">
          {/* Main Content */}
          <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-8">

            {/* Headers */}
            <div className="grid grid-cols-12 gap-4 mb-6">
              <div className="col-span-9">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg text-gray-400">Physical Activity</span>
                </div>
              </div>
              <div className="col-span-3">
                <div className="flex items-center justify-end mb-4">
                  <span className="text-lg text-gray-400 mr-4">Expense</span>
                </div>
              </div>
            </div>

            {/* Days */}
            {filteredDays.map((dayData, dayIndex) => (
              <div key={dayData.day} className="mb-8">
                {/* Day Label */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="px-4 py-2 bg-transparent border-2 border-gray-600 rounded-lg text-white">
                    {dayData.label}
                  </div>
                </div>

                {/* Activities for the day */}
                <div className="space-y-4">
                  {dayData.activities.map((activity, activityIndex) => (
                    <div key={activity.id}>
                      <div className="grid grid-cols-12 gap-4 items-start">
                        {/* Activity Box */}
                        <div className="col-span-9 relative">
                          <div className="bg-gray-800 border-2 border-gray-600 rounded-xl p-6 hover:border-gray-500 transition">
                            <div className="min-h-[64px] flex flex-col justify-center">
                              <span className="text-white font-semibold mb-1">{activity.type}</span>
                              <span className="text-gray-400 text-sm">{activity.description}</span>
                            </div>
                          </div>
                          
                          {/* Badge if exists */}
                          {activity.badge && (
                            <div className="absolute -top-3 left-4">
                              <span className={`px-4 py-2 bg-gradient-to-r ${activity.badgeColor} text-white text-sm font-bold rounded-full shadow-lg`}>
                                {activity.badge}
                              </span>
                            </div>
                          )}
                          
                          {/* Arrow to next activity */}
                          {activityIndex < dayData.activities.length - 1 && (
                            <div className="flex justify-center mt-2">
                              <ChevronDown className="w-6 h-6 text-gray-500" />
                            </div>
                          )}
                        </div>

                        {/* Expense Box */}
                        <div className="col-span-3">
                          <div className="bg-gray-800 border-2 border-gray-600 rounded-xl p-6 hover:border-gray-500 transition">
                            <div className="h-16 flex items-center justify-center">
                              <span className="text-gray-400">₹{activity.expense}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Arrow between days */}
                {dayIndex < filteredDays.length - 1 && (
                  <div className="flex justify-center my-4">
                    <ChevronDown className="w-6 h-6 text-gray-500" />
                  </div>
                )}
              </div>
            ))}

            {/* Add Activity Button */}
            {!isReadOnly && (
              <div className="flex justify-center mt-8">
                <button className="flex items-center gap-2 px-8 py-3 bg-transparent border-2 border-gray-600 rounded-xl text-white hover:border-gray-400 transition">
                  <Plus className="w-5 h-5" />
                  Add Activity
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
