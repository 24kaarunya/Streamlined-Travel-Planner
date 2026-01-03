import React from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Calendar, DollarSign, Users, Clock, Star } from 'lucide-react'

export default function ActivityDetail({ user }) {
  const { id } = useParams()
  const navigate = useNavigate()

  // Mock activity data - would come from API in real app
  const activities = {
    1: { id: 1, title: 'Paragliding in Swiss Alps', location: 'Switzerland', region: 'Europe', type: 'Adventure', price: 250, duration: '3 hours', difficulty: 'Intermediate', maxPeople: 8, rating: 4.8, reviews: 342, description: 'Experience the thrill of paragliding over the stunning Swiss Alps. Soar through the sky with breathtaking views of snow-capped mountains, pristine lakes, and charming alpine villages.', includes: ['Professional instructor', 'All safety equipment', 'Photo package', 'Insurance'], image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800' },
    2: { id: 2, title: 'Beach Paragliding', location: 'Bali', region: 'Asia', type: 'Adventure', price: 150, duration: '2 hours', difficulty: 'Beginner', maxPeople: 6, rating: 4.6, reviews: 218, description: 'Glide over beautiful beaches and crystal-clear waters in Bali. Perfect for beginners and experienced pilots alike.', includes: ['Certified instructor', 'Equipment rental', 'Beach transfer', 'Refreshments'], image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800' },
    3: { id: 3, title: 'Mountain Adventure', location: 'Nepal', region: 'Asia', type: 'Adventure', price: 200, duration: '4 hours', difficulty: 'Advanced', maxPeople: 4, rating: 4.9, reviews: 156, description: 'Trek and paraglide in the Himalayas with stunning mountain views.', includes: ['Expert guide', 'All equipment', 'Mountain permits', 'Traditional meal'], image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' },
    4: { id: 4, title: 'Desert Paragliding', location: 'Dubai', region: 'Asia', type: 'Adventure', price: 300, duration: '2.5 hours', difficulty: 'Intermediate', maxPeople: 10, rating: 4.7, reviews: 289, description: 'Soar over golden sand dunes and experience the desert from above.', includes: ['Professional pilot', 'Premium equipment', 'Desert safari combo', 'Video recording'], image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800' },
    5: { id: 5, title: 'Coastal Flight', location: 'California', region: 'North America', type: 'Adventure', price: 180, duration: '2 hours', difficulty: 'Beginner', maxPeople: 8, rating: 4.5, reviews: 412, description: 'Fly along the stunning California coastline with Pacific Ocean views.', includes: ['Instructor', 'All gear', 'Coastal tour', 'Souvenir photo'], image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800' },
    6: { id: 6, title: 'Valley Experience', location: 'New Zealand', region: 'Oceania', type: 'Adventure', price: 220, duration: '3.5 hours', difficulty: 'Intermediate', maxPeople: 6, rating: 4.9, reviews: 198, description: 'Explore breathtaking valleys and mountains in New Zealand.', includes: ['Expert guide', 'Safety equipment', 'Valley tour', 'Light refreshments'], image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' },
    7: { id: 7, title: 'Sunset Paragliding', location: 'Turkey', region: 'Europe', type: 'Adventure', price: 170, duration: '2 hours', difficulty: 'Beginner', maxPeople: 10, rating: 4.8, reviews: 267, description: 'Experience magical sunset views while paragliding over Turkish landscapes.', includes: ['Certified pilot', 'All equipment', 'Sunset timing', 'Complimentary drinks'], image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800' }
  }

  const activity = activities[id] || activities[1]

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-black border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link to="/discover" className="flex items-center gap-2 text-gray-400 hover:text-white transition">
              <ArrowLeft className="w-5 h-5" />
              Back to Activities
            </Link>
            <div className="w-px h-6 bg-gray-600"></div>
            <span className="text-xl font-bold text-white">GlobeTrotter</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Image */}
        <div className="relative h-96 rounded-2xl overflow-hidden mb-8">
          <img 
            src={activity.image} 
            alt={activity.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 bg-gradient-to-r from-primary-600 to-accent-600 text-white text-sm font-bold rounded-full">
                {activity.type}
              </span>
              <span className="px-3 py-1 bg-gray-800/80 text-white text-sm rounded-full">
                {activity.difficulty}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">{activity.title}</h1>
            <div className="flex items-center gap-4 text-gray-300">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{activity.location}, {activity.region}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{activity.rating} ({activity.reviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="col-span-2 space-y-6">
            {/* Description */}
            <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4">About This Activity</h2>
              <p className="text-gray-300 leading-relaxed">{activity.description}</p>
            </div>

            {/* What's Included */}
            <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4">What's Included</h2>
              <ul className="space-y-2">
                {activity.includes.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Info */}
            <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4">Activity Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-gray-400 text-sm">Duration</p>
                    <p className="text-white font-semibold">{activity.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-gray-400 text-sm">Max Group Size</p>
                    <p className="text-white font-semibold">{activity.maxPeople} people</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="col-span-1">
            <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-6 sticky top-8">
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-white">₹{activity.price}</span>
                  <span className="text-gray-400">per person</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Select Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg px-4 py-3 text-white focus:border-gray-400 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Number of People</label>
                  <select className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg px-4 py-3 text-white focus:border-gray-400 focus:outline-none transition">
                    {Array.from({ length: activity.maxPeople }, (_, i) => i + 1).map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button className="w-full px-6 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold rounded-lg hover:shadow-lg transition mb-3">
                Book Now
              </button>

              <button 
                onClick={() => navigate('/trip/1')}
                className="w-full px-6 py-4 bg-transparent border-2 border-gray-600 text-white font-bold rounded-lg hover:border-gray-400 transition"
              >
                Add to Trip
              </button>

              <p className="text-center text-gray-400 text-sm mt-4">
                Free cancellation up to 24 hours before
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
