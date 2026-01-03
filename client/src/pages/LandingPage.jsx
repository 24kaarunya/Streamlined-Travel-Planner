import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Globe2, User, Lock, Eye, EyeOff, Camera, ArrowLeft } from 'lucide-react'

export default function LandingPage({ setUser }) {
  const navigate = useNavigate()
  
  // Login state
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
    photo: null,
    photoPreview: null,
    showPassword: false
  })

  const handleLoginPhotoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setLoginData({ ...loginData, photo: file, photoPreview: reader.result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (loginData.username && loginData.password) {
      const user = {
        id: 1,
        name: loginData.username,
        email: loginData.username + '@example.com',
        photo: loginData.photoPreview,
        currency: 'USD',
        language: 'en'
      }
      setUser(user)
      localStorage.setItem('user', JSON.stringify(user))
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Globe2 className="w-8 h-8 text-white" />
              <span className="text-2xl font-bold text-white">
                GlobeTrotter
              </span>
            </div>
            <Link to="/" className="flex items-center gap-2 text-white hover:text-white/80 transition">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content - Login Only */}
      <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center items-center min-h-[calc(100vh-4rem)]">
        
        {/* Login Screen */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">HELLO</h2>
            <p className="text-white/80">Welcome back! Sign in to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Photo Upload */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/40 flex items-center justify-center overflow-hidden shadow-xl">
                  {loginData.photoPreview ? (
                    <img src={loginData.photoPreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="w-12 h-12 text-white/60" />
                  )}
                </div>
                <label className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition">
                  <Camera className="w-5 h-5 text-primary-600" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLoginPhotoChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Username */}
            <div>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none transition-all"
                  placeholder="Username"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <input
                  type={loginData.showPassword ? 'text' : 'password'}
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="w-full pl-12 pr-12 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none transition-all"
                  placeholder="Password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setLoginData({ ...loginData, showPassword: !loginData.showPassword })}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
                >
                  {loginData.showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <a href="#" className="text-white/80 hover:text-white text-sm underline transition">
                Forgot Password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3 bg-white text-primary-600 font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              Login Button
            </button>

            {/* Register Link */}
            <div className="text-center pt-4">
              <p className="text-white/80 mb-3">Don't have an account?</p>
              <Link
                to="/register"
                className="w-full block py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border-2 border-white/40 hover:bg-white/30 transition-all"
              >
                Register
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
