import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Camera, Edit2, ArrowLeft, User } from 'lucide-react'

export default function Profile({ user, setUser }) {
  const navigate = useNavigate()
  const [showEditModal, setShowEditModal] = useState(false)
  const [profileImage, setProfileImage] = useState(null)
  const [editedUser, setEditedUser] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    location: '',
    bio: ''
  })

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  // Load trips from localStorage and merge with default trips
  const defaultTrips = [
    { id: 1, title: 'European Adventure', destination: 'Paris, France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800', startDate: '2026-06-15', endDate: '2026-06-30' },
    { id: 2, title: 'Asian Explorer', destination: 'Tokyo, Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800', startDate: '2026-08-10', endDate: '2026-08-25' },
    { id: 3, title: 'Beach Paradise', destination: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800', startDate: '2026-09-05', endDate: '2026-09-15' }
  ]
  
  const savedTrips = JSON.parse(localStorage.getItem('preplannedTrips') || '[]')
  const preplannedTrips = [...defaultTrips, ...savedTrips]

  const previousTrips = [
    { id: 4, title: 'Mountain Retreat', destination: 'Swiss Alps', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', startDate: '2025-12-10', endDate: '2025-12-20' },
    { id: 5, title: 'Desert Safari', destination: 'Dubai, UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800', startDate: '2025-11-01', endDate: '2025-11-10' },
    { id: 6, title: 'Island Hopping', destination: 'Greece', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800', startDate: '2025-10-05', endDate: '2025-10-18' }
  ]

  const handleSaveProfile = () => {
    setUser({ ...user, ...editedUser })
    setShowEditModal(false)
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
        {/* User Details Section */}
        <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-8 mb-8">
          <div className="grid grid-cols-3 gap-8">
            {/* Profile Image */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="w-48 h-48 rounded-full border-4 border-gray-600 bg-gray-800 flex items-center justify-center overflow-hidden">
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-gray-500 text-sm">Image of the User</span>
                  )}
                </div>
                <input 
                  type="file" 
                  id="profile-upload" 
                  accept="image/*" 
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button 
                  onClick={() => document.getElementById('profile-upload').click()}
                  className="absolute bottom-2 right-2 w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white hover:shadow-lg transition"
                >
                  <Camera className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* User Details */}
            <div className="col-span-2">
              <div className="bg-gray-800/50 border-2 border-gray-600 rounded-xl p-6 h-full">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-400">Name</label>
                    <p className="text-white text-lg font-semibold">{user?.name || 'John Doe'}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Email</label>
                    <p className="text-white">{user?.email || 'john.doe@example.com'}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Phone</label>
                    <p className="text-white">{editedUser.phone || '+1 (555) 123-4567'}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Location</label>
                    <p className="text-white">{editedUser.location || 'New York, USA'}</p>
                  </div>
                  <button 
                    onClick={() => setShowEditModal(true)}
                    className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition flex items-center gap-2"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit Information
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preplanned Trips Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Preplanned Trips</h2>
          <div className="grid grid-cols-3 gap-6">
            {preplannedTrips.map(trip => (
              <div
                key={trip.id}
                className="relative bg-gray-900 border-2 border-gray-700 rounded-2xl overflow-hidden hover:border-gray-500 transition group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={trip.image} 
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{trip.title}</h3>
                  <p className="text-gray-400 text-sm mb-1">{trip.destination}</p>
                  <p className="text-gray-500 text-xs mb-4">{trip.startDate} - {trip.endDate}</p>
                  <button
                    onClick={() => navigate(`/itinerary/${trip.id}?readonly=true`)}
                    className="w-full px-6 py-2 bg-transparent border-2 border-gray-600 rounded-lg text-white hover:border-gray-400 transition"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Previous Trips Section */}
        <div className="relative">
          <h2 className="text-2xl font-bold text-white mb-4">Previous Trips</h2>
          <div className="grid grid-cols-3 gap-6">
            {previousTrips.map(trip => (
              <div
                key={trip.id}
                className="relative bg-gray-900 border-2 border-gray-700 rounded-2xl overflow-hidden hover:border-gray-500 transition group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={trip.image} 
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{trip.title}</h3>
                  <p className="text-gray-400 text-sm mb-1">{trip.destination}</p>
                  <p className="text-gray-500 text-xs mb-4">{trip.startDate} - {trip.endDate}</p>
                  <button
                    onClick={() => navigate(`/itinerary/${trip.id}?readonly=true`)}
                    className="w-full px-6 py-2 bg-transparent border-2 border-gray-600 rounded-lg text-white hover:border-gray-400 transition"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6">
          <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Edit Profile</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  value={editedUser.name}
                  onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                  className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg px-4 py-3 text-white focus:border-gray-400 focus:outline-none transition"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  value={editedUser.email}
                  onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                  className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg px-4 py-3 text-white focus:border-gray-400 focus:outline-none transition"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Phone</label>
                <input
                  type="tel"
                  value={editedUser.phone}
                  onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                  className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg px-4 py-3 text-white focus:border-gray-400 focus:outline-none transition"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Location</label>
                <input
                  type="text"
                  value={editedUser.location}
                  onChange={(e) => setEditedUser({ ...editedUser, location: e.target.value })}
                  placeholder="New York, USA"
                  className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg px-4 py-3 text-white focus:border-gray-400 focus:outline-none transition"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Bio</label>
                <textarea
                  value={editedUser.bio}
                  onChange={(e) => setEditedUser({ ...editedUser, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                  rows="4"
                  className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg px-4 py-3 text-white focus:border-gray-400 focus:outline-none transition"
                ></textarea>
              </div>
            </div>
            
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleSaveProfile}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:shadow-lg transition"
              >
                Save Changes
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 px-6 py-3 bg-transparent border-2 border-gray-600 text-white rounded-lg hover:border-gray-400 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
