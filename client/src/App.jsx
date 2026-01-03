import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import TripPlanner from './pages/TripPlanner'
import TripListing from './pages/TripListing'
import ItineraryView from './pages/ItineraryView'
import CityDiscovery from './pages/CityDiscovery'
import ActivityDetail from './pages/ActivityDetail'
import BudgetPlanner from './pages/BudgetPlanner'
import Community from './pages/Community'
import CalendarView from './pages/CalendarView'
import AdminPanel from './pages/AdminPanel'
import Profile from './pages/Profile'
import PublicTrip from './pages/PublicTrip'

function App() {
  const [user, setUser] = useState(() => {
    // Load user from localStorage on initial render
    const savedUser = localStorage.getItem('globetrotter_user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('globetrotter_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('globetrotter_user')
    }
  }, [user])

  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/auth" />
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<LandingPage setUser={setUser} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard user={user} setUser={setUser} /></ProtectedRoute>} />
        <Route path="/trips" element={<ProtectedRoute><TripListing user={user} /></ProtectedRoute>} />
        <Route path="/trip/:id" element={<ProtectedRoute><TripPlanner user={user} /></ProtectedRoute>} />
        <Route path="/itinerary/:id" element={<ProtectedRoute><ItineraryView user={user} /></ProtectedRoute>} />
        <Route path="/discover" element={<ProtectedRoute><CityDiscovery user={user} /></ProtectedRoute>} />
        <Route path="/activity/:id" element={<ProtectedRoute><ActivityDetail user={user} /></ProtectedRoute>} />
        <Route path="/community" element={<ProtectedRoute><Community user={user} /></ProtectedRoute>} />
        <Route path="/calendar" element={<ProtectedRoute><CalendarView user={user} /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AdminPanel user={user} /></ProtectedRoute>} />
        <Route path="/budget/:id" element={<ProtectedRoute><BudgetPlanner user={user} /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile user={user} setUser={setUser} /></ProtectedRoute>} />
        <Route path="/shared/:id" element={<PublicTrip />} />
      </Routes>
    </Router>
  )
}

export default App
