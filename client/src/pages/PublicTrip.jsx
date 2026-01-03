import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Globe2, Calendar, MapPin, DollarSign, User, Clock } from 'lucide-react'

export default function PublicTrip() {
  const { id } = useParams()

  const trip = {
    id: 1,
    title: 'European Adventure',
    author: 'Travel Enthusiast',
    startDate: '2026-06-15',
    endDate: '2026-06-30',
    budget: 5000,
    description: 'A comprehensive 2-week journey through Europe\'s most iconic cities',
    cities: [
      {
        id: 1,
        name: 'Paris',
        country: 'France',
        days: 5,
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
        highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral']
      },
      {
        id: 2,
        name: 'Rome',
        country: 'Italy',
        days: 5,
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&h=400&fit=crop',
        highlights: ['Colosseum', 'Vatican City', 'Trevi Fountain']
      },
      {
        id: 3,
        name: 'Barcelona',
        country: 'Spain',
        days: 5,
        image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&h=400&fit=crop',
        highlights: ['Sagrada Familia', 'Park Güell', 'La Rambla']
      }
    ]
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Public Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Globe2 className="w-8 h-8 text-primary-600" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                GlobeTrotter
              </span>
            </Link>
            <Link to="/register" className="btn-primary">
              Create Your Own Trip
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="gradient-bg text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <User className="w-4 h-4" />
            <span>Shared by {trip.author}</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">{trip.title}</h1>
          <p className="text-xl text-primary-100 mb-8">{trip.description}</p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{trip.startDate} → {trip.endDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{trip.cities.reduce((sum, city) => sum + city.days, 0)} days</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>{trip.cities.length} cities</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              <span>₹{trip.budget.toLocaleString()} budget</span>
            </div>
          </div>
        </div>
      </div>

      {/* Itinerary */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Trip Itinerary</h2>
        
        <div className="space-y-8">
          {trip.cities.map((city, index) => (
            <div key={city.id} className="card overflow-hidden">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative h-64 md:h-auto">
                  <img 
                    src={city.image} 
                    alt={city.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-full gradient-bg text-white font-bold flex items-center justify-center text-xl">
                    {index + 1}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{city.name}, {city.country}</h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Clock className="w-4 h-4" />
                    <span>{city.days} days</span>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Top Highlights</h4>
                    <ul className="space-y-2">
                      {city.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center card p-8 gradient-bg text-white">
          <h3 className="text-2xl font-bold mb-4">Love this itinerary?</h3>
          <p className="text-primary-100 mb-6">
            Create your own customized trip with GlobeTrotter's powerful planning tools
          </p>
          <Link to="/register" className="inline-block px-8 py-4 bg-white text-primary-600 font-bold rounded-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
            Start Planning Your Trip
          </Link>
        </div>
      </div>
    </div>
  )
}
