import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, Filter, ChevronLeft, ChevronRight, User, ArrowLeft } from 'lucide-react'

export default function CalendarView({ user }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [currentMonthIndex, setCurrentMonthIndex] = useState(2) // March = 2
  const [currentYear, setCurrentYear] = useState(2026)
  const [showFilterMenu, setShowFilterMenu] = useState(false)
  const [showGroupByMenu, setShowGroupByMenu] = useState(false)
  const [showSortByMenu, setShowSortByMenu] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState('All Trips')
  const [selectedGroupBy, setSelectedGroupBy] = useState('Month')
  const [selectedSortBy, setSelectedSortBy] = useState('Date')

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December']
  
  const currentMonth = `${monthNames[currentMonthIndex]} ${currentYear}`

  const handlePreviousMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonthIndex(currentMonthIndex - 1)
    }
  }

  const handleNextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonthIndex(currentMonthIndex + 1)
    }
  }

  let trips = [
    { id: 1, name: 'PARIS TRIP', dates: [4, 5], color: 'bg-blue-200', duration: 2, budget: 2000, status: 'active', month: 2, year: 2026 },
    { id: 2, name: 'PARIS 10', dates: [9, 11], color: 'bg-gray-300', duration: 3, budget: 1500, status: 'active', month: 2, year: 2026 },
    { id: 3, name: 'NYC - GETAWAY', dates: [14, 15, 22, 28], color: 'bg-gray-400', duration: 4, budget: 3000, status: 'active', month: 2, year: 2026 },
    { id: 4, name: 'JAPAN ADVENTURE', dates: [16, 17, 18], color: 'bg-gray-300', duration: 3, budget: 2500, status: 'upcoming', month: 2, year: 2026 }
  ]

  // Apply status filter
  if (selectedFilter === 'Active') {
    trips = trips.filter(trip => trip.status === 'active')
  } else if (selectedFilter === 'Upcoming') {
    trips = trips.filter(trip => trip.status === 'upcoming')
  } else if (selectedFilter === 'Past') {
    trips = trips.filter(trip => trip.status === 'past')
  }

  // Apply month filter
  trips = trips.filter(trip => trip.month === currentMonthIndex && trip.year === currentYear)

  // Apply search filter
  if (searchQuery) {
    trips = trips.filter(trip => 
      trip.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  // Apply sorting
  if (selectedSortBy === 'Name') {
    trips = [...trips].sort((a, b) => a.name.localeCompare(b.name))
  } else if (selectedSortBy === 'Duration') {
    trips = [...trips].sort((a, b) => b.duration - a.duration)
  } else if (selectedSortBy === 'Budget') {
    trips = [...trips].sort((a, b) => b.budget - a.budget)
  } else { // Date
    trips = [...trips].sort((a, b) => Math.min(...a.dates) - Math.min(...b.dates))
  }

  const calendar = [
    // Week 1
    [null, null, null, null, null, 1, 2],
    // Week 2
    [3, 4, 5, 4, 5, 7, 8, 9],
    // Week 3
    [9, 11, 9, 11, 12, 14, 15, 16],
    // Week 4
    [16, 17, 18, 18, 20, 21, 22, 23],
    // Week 5
    [23, 25, 26, 26, 27, 28, null, null],
    // Week 6
    [30, null, null, null, null, null, null, null]
  ]

  const getTripForDate = (date) => {
    if (!date) return null
    
    if ([4, 5].includes(date)) return { name: 'PARIS TRIP', span: date === 4 ? 2 : 0 }
    if ([9, 11].includes(date) && date !== 10) return { name: 'PARIS 10', span: 0 }
    if (date === 14) return { name: 'NYC - GETAWAY', span: 2 }
    if (date === 16) return { name: 'JAPAN ADVENTURE', span: 0 }
    if (date === 22 || date === 28) return { name: 'NYC GETAWAY', span: 0 }
    
    return null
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
        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-6">Calendar</h1>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trips, destinations..."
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
                <div className="absolute top-full mt-2 right-0 bg-gray-800 border-2 border-gray-600 rounded-lg shadow-xl z-10 min-w-[200px]">
                  {['None', 'Month', 'Trip', 'Destination'].map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedGroupBy(option)
                        setShowGroupByMenu(false)
                      }}
                      className="w-full px-4 py-2 text-left text-white hover:bg-gray-700 transition first:rounded-t-lg last:rounded-b-lg"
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
                <div className="absolute top-full mt-2 right-0 bg-gray-800 border-2 border-gray-600 rounded-lg shadow-xl z-10 min-w-[200px]">
                  {['All Trips', 'Upcoming', 'Past', 'Active'].map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedFilter(option)
                        setShowFilterMenu(false)
                      }}
                      className="w-full px-4 py-2 text-left text-white hover:bg-gray-700 transition first:rounded-t-lg last:rounded-b-lg"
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
                  setShowFilterMenu(false)
                  setShowGroupByMenu(false)
                }}
                className="px-6 py-3 bg-transparent border-2 border-gray-600 rounded-lg text-white hover:border-gray-400 transition"
              >
                Sort by: {selectedSortBy}
              </button>
              {showSortByMenu && (
                <div className="absolute top-full mt-2 right-0 bg-gray-800 border-2 border-gray-600 rounded-lg shadow-xl z-10 min-w-[200px]">
                  {['Date', 'Name', 'Duration', 'Budget'].map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedSortBy(option)
                        setShowSortByMenu(false)
                      }}
                      className="w-full px-4 py-2 text-left text-white hover:bg-gray-700 transition first:rounded-t-lg last:rounded-b-lg"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-2xl p-8 max-w-3xl mx-auto">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={handlePreviousMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-bold text-gray-900">{currentMonth}</h3>
            <button 
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day Headers */}
            {['SUN', 'MON', 'MON', 'THI', 'WIL', 'THI', 'SHT', 'SUN'].slice(0, 7).map((day, i) => (
              <div key={i} className="text-center font-bold text-gray-600 text-sm py-2">
                {day}
              </div>
            ))}

            {/* Calendar Days */}
            {[1, 2, null, null, null, null, null,
              3, 4, 5, 6, 7, 8, 9,
              10, 11, 12, 13, 14, 15, 16,
              17, 18, 19, 20, 21, 22, 23,
              24, 25, 26, 27, 28, 29, 30,
              31].map((date, index) => {
              // Find trips that include this date
              const tripsOnDate = trips.filter(trip => trip.dates.includes(date))
              const hasTrip = tripsOnDate.length > 0
              const tripOnDate = tripsOnDate[0]

              return (
                <div
                  key={index}
                  className={`min-h-[80px] p-2 border border-gray-200 ${
                    hasTrip ? tripOnDate.color :
                    date ? 'bg-white hover:bg-gray-50' : 'bg-gray-50'
                  } transition cursor-pointer relative`}
                >
                  {date && (
                    <>
                      <div className="text-sm font-semibold text-gray-900">{date}</div>
                      {tripsOnDate.map((trip, i) => (
                        <div key={i} className="text-xs font-bold text-gray-700 mt-1">
                          {trip.name}
                        </div>
                      ))}
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
