import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Globe2, LogOut, User, Settings, Home } from 'lucide-react'

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    setUser(null)
    navigate('/')
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <Globe2 className="w-8 h-8 text-primary-600" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              GlobeTrotter
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="flex items-center gap-2 text-gray-700 hover:text-primary-600 font-medium transition">
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <Link to="/discover" className="text-gray-700 hover:text-primary-600 font-medium transition">
              Discover
            </Link>
            <Link to="/profile" className="flex items-center gap-2 text-gray-700 hover:text-primary-600 font-medium transition">
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Profile</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-700 hover:text-red-600 font-medium transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
