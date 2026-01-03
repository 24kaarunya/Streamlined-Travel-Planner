import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { SlidersHorizontal, Filter, User, ArrowLeft } from 'lucide-react'
import { PieChart, Pie, Cell, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AdminPanel() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('users')
  const [showGroupByMenu, setShowGroupByMenu] = useState(false)
  const [showFilterMenu, setShowFilterMenu] = useState(false)
  const [showSortByMenu, setShowSortByMenu] = useState(false)
  const [selectedGroupBy, setSelectedGroupBy] = useState('None')
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [selectedSortBy, setSelectedSortBy] = useState('Default')

  const pieData = [
    { name: 'Active Users', value: 65, color: '#10b981' },
    { name: 'New Users', value: 35, color: '#3b82f6' }
  ]

  const lineData = [
    { month: 'Jan', value: 30 },
    { month: 'Feb', value: 45 },
    { month: 'Mar', value: 38 },
    { month: 'Apr', value: 60 },
    { month: 'May', value: 55 }
  ]

  const barData = [
    { name: 'Week 1', value: 40 },
    { name: 'Week 2', value: 60 },
    { name: 'Week 3', value: 80 }
  ]

  return (
    <div className="min-h-screen bg-black">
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

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12">
            <h1 className="text-3xl font-bold text-white mb-6">Admin Panel</h1>

            <div className="mb-8">
              <div className="flex gap-4 items-center">
                <div className="flex-1 relative">
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search bar ......" className="w-full bg-transparent border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-gray-400 focus:outline-none transition" />
                </div>
                <div className="relative">
                  <button 
                    onClick={() => {
                      setShowGroupByMenu(!showGroupByMenu)
                      setShowFilterMenu(false)
                      setShowSortByMenu(false)
                    }}
                    className="px-6 py-3 bg-transparent border-2 border-gray-600 rounded-lg text-white hover:border-gray-400 transition flex items-center gap-2 whitespace-nowrap"
                  >
                    <SlidersHorizontal className="w-4 h-4" />Group by: {selectedGroupBy}
                  </button>
                  {showGroupByMenu && (
                    <div className="absolute top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-[200px] z-10">
                      {['None', 'Status', 'Date'].map(option => (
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
                    className="px-6 py-3 bg-transparent border-2 border-gray-600 rounded-lg text-white hover:border-gray-400 transition flex items-center gap-2 whitespace-nowrap"
                  >
                    <Filter className="w-4 h-4" />Filter: {selectedFilter}
                  </button>
                  {showFilterMenu && (
                    <div className="absolute top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-[200px] z-10">
                      {['All', 'Active', 'Inactive', 'New'].map(option => (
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
                    className="px-6 py-3 bg-transparent border-2 border-gray-600 rounded-lg text-white hover:border-gray-400 transition whitespace-nowrap"
                  >
                    Sort by: {selectedSortBy}
                  </button>
                  {showSortByMenu && (
                    <div className="absolute top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-[200px] z-10">
                      {['Default', 'Name (A-Z)', 'Name (Z-A)', 'Date'].map(option => (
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

            <div className="flex gap-4 mb-8">
              <button onClick={() => setActiveTab('users')} className={activeTab === 'users' ? 'px-6 py-3 rounded-lg font-semibold transition bg-gray-700 text-white border-2 border-gray-500' : 'px-6 py-3 rounded-lg font-semibold transition bg-transparent text-gray-400 border-2 border-gray-700 hover:border-gray-500'}>Manage Users</button>
              <button onClick={() => setActiveTab('cities')} className={activeTab === 'cities' ? 'px-6 py-3 rounded-lg font-semibold transition bg-gray-700 text-white border-2 border-gray-500' : 'px-6 py-3 rounded-lg font-semibold transition bg-transparent text-gray-400 border-2 border-gray-700 hover:border-gray-500'}>Popular cities</button>
              <button onClick={() => setActiveTab('activities')} className={activeTab === 'activities' ? 'px-6 py-3 rounded-lg font-semibold transition bg-gray-700 text-white border-2 border-gray-500' : 'px-6 py-3 rounded-lg font-semibold transition bg-transparent text-gray-400 border-2 border-gray-700 hover:border-gray-500'}>Popular Activities</button>
              <button onClick={() => setActiveTab('trends')} className={activeTab === 'trends' ? 'px-6 py-3 rounded-lg font-semibold transition bg-gray-700 text-white border-2 border-gray-500' : 'px-6 py-3 rounded-lg font-semibold transition bg-transparent text-gray-400 border-2 border-gray-700 hover:border-gray-500'}>User Trends and Analytics</button>
            </div>

            <div className="bg-gray-100 rounded-3xl p-8">
              {activeTab === 'users' && (
                <>
                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                      <div className="flex items-start gap-4 mb-6">
                        <div className="space-y-3 flex-1">
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
                              <div className="flex-1 h-4 bg-gray-300 rounded"></div>
                            </div>
                          ))}
                        </div>
                        <div className="w-40 h-40">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie data={pieData} cx="50%" cy="50%" outerRadius={60} dataKey="value">
                                {pieData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                              </Pie>
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>
                    <div></div>
                  </div>
                  <div className="mb-8">
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={lineData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                        <XAxis dataKey="month" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip />
                        <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={barData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                          <XAxis dataKey="name" stroke="#666" />
                          <YAxis stroke="#666" />
                          <Tooltip />
                          <Bar dataKey="value" fill="#fb923c" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-3">
                      {[1, 2, 3, 4, 5].map(i => (<div key={i} className="h-4 bg-gray-300 rounded"></div>))}
                    </div>
                  </div>
                </>
              )}
              {activeTab === 'cities' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Popular Cities</h2>
                  <div className="grid grid-cols-3 gap-4">
                    {['Paris', 'Tokyo', 'New York', 'London', 'Dubai', 'Barcelona'].map((city, i) => (
                      <div key={i} className="bg-white p-6 rounded-xl shadow-md border-2 border-gray-200">
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold text-gray-800">{city}</span>
                          <span className="text-sm text-gray-500">{Math.floor(Math.random() * 500 + 100)} visits</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === 'activities' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Popular Activities</h2>
                  <div className="grid grid-cols-2 gap-6">
                    {[{ name: 'City Tours', count: 1250 }, { name: 'Museum Visits', count: 980 }, { name: 'Food Tours', count: 870 }, { name: 'Adventure Sports', count: 650 }, { name: 'Beach Activities', count: 720 }, { name: 'Shopping', count: 560 }].map((activity, i) => (
                      <div key={i} className="bg-white p-6 rounded-xl shadow-md border-2 border-gray-200">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-lg font-semibold text-gray-800">{activity.name}</span>
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">{activity.count}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: `${(activity.count / 1250) * 100}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === 'trends' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">User Trends and Analytics</h2>
                  <div className="grid grid-cols-4 gap-4 mb-8">
                    {[{ label: 'Total Users', value: '12,450', change: '+12%' }, { label: 'Active Users', value: '8,320', change: '+8%' }, { label: 'New Users', value: '1,240', change: '+24%' }, { label: 'Avg. Trips', value: '3.2', change: '+5%' }].map((stat, i) => (
                      <div key={i} className="bg-white p-6 rounded-xl shadow-md border-2 border-gray-200">
                        <div className="text-sm text-gray-500 mb-1">{stat.label}</div>
                        <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
                        <div className="text-sm text-green-600 font-medium">{stat.change}</div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md border-2 border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">User Growth Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={[{ month: 'Jan', users: 8500 }, { month: 'Feb', users: 9200 }, { month: 'Mar', users: 9800 }, { month: 'Apr', users: 10500 }, { month: 'May', users: 11200 }, { month: 'Jun', users: 12450 }]}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                        <XAxis dataKey="month" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6', r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
