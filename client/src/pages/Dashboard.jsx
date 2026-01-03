import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Globe2, Filter, Search, SlidersHorizontal, User, LogOut } from 'lucide-react'
import Navbar from '../components/Navbar'

export default function Dashboard({ user, setUser }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleLogout = () => {
    // Clear user data and redirect to login
    navigate('/auth')
  }
  
  const [trips, setTrips] = useState([
    {
      id: 1,
      title: 'Colorful Kangaroo',
      destinations: ['Sydney', 'Melbourne'],
      startDate: '2026-06-15',
      endDate: '2026-06-30',
      budget: 5000,
      spent: 3200,
      status: 'planning',
      image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      title: 'Cultured Bear',
      destinations: ['Paris', 'Rome'],
      startDate: '2026-09-10',
      endDate: '2026-09-25',
      budget: 4500,
      spent: 1200,
      status: 'upcoming',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=250&fit=crop',
      badge: null
    },
    {
      id: 3,
      title: 'Rowdy Wombat',
      destinations: ['Tokyo'],
      startDate: '2026-03-20',
      endDate: '2026-03-23',
      budget: 1500,
      spent: 1500,
      status: 'completed',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=250&fit=crop',
      badge: null
    }
  ])

  const regions = [
    { id: 1, name: 'Europe', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&h=200&fit=crop' },
    { id: 2, name: 'Asia', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&h=200&fit=crop' },
    { id: 3, name: 'Americas', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=300&h=200&fit=crop' },
    { id: 4, name: 'Africa', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=300&h=200&fit=crop' },
    { id: 5, name: 'Oceania', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=300&h=200&fit=crop' }
  ]

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newTrip, setNewTrip] = useState({
    title: '',
    startDate: '',
    endDate: '',
    budget: '',
    selectedPlaces: []
  })

  const suggestedPlaces = [
    { id: 1, name: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=200&h=150&fit=crop', badge: 'Wise Pelican' },
    { id: 2, name: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=200&h=150&fit=crop', badge: 'Authentic Marten' },
    { id: 3, name: 'New York', country: 'USA', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=200&h=150&fit=crop', badge: 'Substantial Barracuda' },
    { id: 4, name: 'Barcelona', country: 'Spain', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=200&h=150&fit=crop', badge: 'MARSHAL A' },
    { id: 5, name: 'Dubai', country: 'UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=200&h=150&fit=crop', badge: 'Esteemed Cod' },
    { id: 6, name: 'Rome', country: 'Italy', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=200&h=150&fit=crop', badge: 'Productive Loris' }
  ]

  const togglePlace = (place) => {
    const isSelected = newTrip.selectedPlaces.find(p => p.id === place.id)
    if (isSelected) {
      setNewTrip({
        ...newTrip,
        selectedPlaces: newTrip.selectedPlaces.filter(p => p.id !== place.id)
      })
    } else {
      setNewTrip({
        ...newTrip,
        selectedPlaces: [...newTrip.selectedPlaces, place]
      })
    }
  }

  const handleCreateTrip = () => {
    if (newTrip.title && newTrip.startDate && newTrip.endDate) {
      const trip = {
        id: trips.length + 1,
        ...newTrip,
        destinations: newTrip.selectedPlaces.map(p => p.name),
        spent: 0,
        status: 'planning',
        image: newTrip.selectedPlaces.length > 0 ? newTrip.selectedPlaces[0].image : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop'
      }
      setTrips([...trips, trip])
      setShowCreateModal(false)
      setNewTrip({ title: '', startDate: '', endDate: '', budget: '', selectedPlaces: [] })
      // Navigate to TripPlanner (Build Itenary Screen)
      navigate(`/trip/${trip.id}`)
    }
  }

  const stats = {
    totalTrips: trips.length,
    upcomingTrips: trips.filter(t => t.status === 'upcoming' || t.status === 'planning').length,
    totalBudget: trips.reduce((sum, t) => sum + Number(t.budget), 0),
    countriesVisited: 12
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} setUser={setUser} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Banner Section */}
        <section className="mb-8">
          <div className="relative h-64 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-r from-primary-600 to-accent-600">
            <img 
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=400&fit=crop" 
              alt="Banner" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <div className="absolute top-4 right-4 flex gap-2">
                <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                  {user?.name || 'arjunkofficial2007'}
                </span>
              </div>
              <h1 className="text-5xl font-bold mb-2">Banner Image</h1>
            </div>
          </div>
        </section>

        {/* Search Bar */}
        <section className="mb-8">
          <div className="bg-white rounded-xl shadow-lg p-4">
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
              <button className="px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5" />
                Group by
              </button>
              <button className="px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filter
              </button>
              <button className="px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                Sort by...
              </button>
              <button 
                onClick={() => navigate('/trips')}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-lg hover:shadow-lg transition font-semibold"
              >
                View All Trips
              </button>
              <button 
                onClick={() => navigate('/community')}
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition font-semibold"
              >
                Community
              </button>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-8">
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/calendar')}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition font-semibold flex items-center justify-center gap-2"
            >
              📅 Calendar View
            </button>
            <button 
              onClick={() => navigate('/admin')}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg hover:shadow-lg transition font-semibold flex items-center justify-center gap-2"
            >
              🔧 Admin Panel
            </button>
          </div>
        </section>

        {/* Top Regional Selections */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Top Regional Selections</h2>
          <div className="grid grid-cols-5 gap-4">
            {regions.map((region) => (
              <div 
                key={region.id}
                className="card overflow-hidden cursor-pointer transform hover:scale-105 transition-all h-32"
              >
                <div className="h-full overflow-hidden">
                  <img src={region.image} alt={region.name} className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Previous Trips */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Previous Trips</h2>
          <div className="grid grid-cols-3 gap-6">
            {trips.map(trip => (
              <div 
                key={trip.id}
                onClick={() => navigate(`/trip/${trip.id}`)}
                className="card overflow-hidden cursor-pointer group relative h-64"
              >
                <div className="h-full overflow-hidden">
                  <img 
                    src={trip.image} 
                    alt={trip.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  {trip.badge && (
                    <span className="inline-block px-3 py-1 bg-purple-600 text-white text-sm rounded-full mb-2">
                      {trip.badge}
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white">{trip.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Floating Action Button */}
        <button
          onClick={() => setShowCreateModal(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all flex items-center justify-center z-40"
        >
          <Plus className="w-8 h-8" />
        </button>
      </div>

      {/* Create Trip Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 rounded-2xl max-w-6xl w-full p-8 max-h-[90vh] overflow-y-auto text-white shadow-2xl border border-gray-800">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Create a new Trip
              </h3>
              <button
                onClick={() => {
                  setShowCreateModal(false)
                  setNewTrip({ title: '', startDate: '', endDate: '', budget: '', selectedPlaces: [] })
                }}
                className="w-12 h-12 rounded-full border-2 border-gray-600 flex items-center justify-center hover:bg-red-500 hover:border-red-500 transition-all hover:rotate-90 transform duration-300"
              >
                ✕
              </button>
            </div>
            
            {/* Main Form Area */}
            <div className="space-y-5">
                {/* Name your trip */}
                <div className="group">
                  <label className="block text-sm font-semibold mb-2 text-gray-300 group-focus-within:text-blue-400 transition-colors">
                    Name your trip
                  </label>
                  <input
                    type="text"
                    value={newTrip.title}
                    onChange={(e) => setNewTrip({ ...newTrip, title: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all hover:bg-gray-800 backdrop-blur-sm"
                    placeholder="e.g., Adventure to Paradise"
                  />
                </div>

                {/* Start Date */}
                <div className="group">
                  <label className="block text-sm font-semibold mb-2 text-gray-300 group-focus-within:text-blue-400 transition-colors">
                    Start Date:
                  </label>
                  <input
                    type="date"
                    value={newTrip.startDate}
                    onChange={(e) => setNewTrip({ ...newTrip, startDate: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white transition-all hover:bg-gray-800 backdrop-blur-sm"
                    placeholder="dd-mm-yyyy"
                  />
                </div>

                {/* Select a Place */}
                <div className="group">
                  <label className="block text-sm font-semibold mb-2 text-gray-300 group-focus-within:text-blue-400 transition-colors">
                    Select a Place:
                  </label>
                  <input
                    type="text"
                    placeholder="Search for places..."
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all hover:bg-gray-800 backdrop-blur-sm"
                  />
                </div>

                {/* End Date */}
                <div className="group">
                  <label className="block text-sm font-semibold mb-2 text-gray-300 group-focus-within:text-blue-400 transition-colors">
                    End Date:
                  </label>
                  <input
                    type="date"
                    value={newTrip.endDate}
                    onChange={(e) => setNewTrip({ ...newTrip, endDate: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white transition-all hover:bg-gray-800 backdrop-blur-sm"
                    placeholder="dd-mm-yyyy"
                  />
                </div>

                {/* Suggestions Section */}
                <div className="border-t border-gray-700/50 pt-6 mt-8">
                  <h4 className="text-xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Suggestions for Places to Visit/Activities to perform
                  </h4>
                  <div className="grid grid-cols-3 gap-5 mb-8">
                    {suggestedPlaces.map((place) => {
                      const isSelected = newTrip.selectedPlaces.find(p => p.id === place.id)
                      return (
                        <div
                          key={place.id}
                          onClick={() => togglePlace(place)}
                          className={`relative bg-gray-800 border-2 rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-300 shadow-xl group ${
                            isSelected 
                              ? 'border-blue-500 scale-105 shadow-2xl shadow-blue-500/50 bg-gradient-to-br from-blue-900/30 to-purple-900/30' 
                              : 'border-gray-700 hover:border-blue-400 hover:scale-105 hover:shadow-2xl'
                          }`}
                        >
                          {/* Card Image */}
                          <div className="h-40 overflow-hidden relative">
                            <img 
                              src={place.image} 
                              alt={place.name}
                              className={`w-full h-full object-cover transition-all duration-300 ${
                                isSelected ? 'opacity-80 scale-110' : 'opacity-60 group-hover:opacity-80 group-hover:scale-110'
                              }`}
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                          </div>
                          
                          {/* Card Content */}
                          <div className="p-4 bg-gray-800/95">
                            <h5 className="text-white font-bold text-sm mb-1">{place.name}</h5>
                            <p className="text-gray-400 text-xs">{place.country}</p>
                          </div>
                          
                          {/* Badge */}
                          <div className="absolute top-3 left-3">
                            <span className="px-3 py-1.5 bg-gradient-to-r from-pink-600 to-purple-600 text-white text-xs font-bold rounded-full shadow-lg backdrop-blur-sm">
                              {place.badge}
                            </span>
                          </div>
                          
                          {/* Selection Indicator */}
                          {isSelected && (
                            <div className="absolute top-3 right-3 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                  
                  {/* Create Trip Button */}
                  <div className="flex justify-center pt-4">
                    <button
                      onClick={handleCreateTrip}
                      disabled={!newTrip.title || !newTrip.startDate || !newTrip.endDate}
                      className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-2xl hover:shadow-blue-500/50 disabled:hover:scale-100"
                    >
                      Create Trip
                    </button>
                  </div>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
