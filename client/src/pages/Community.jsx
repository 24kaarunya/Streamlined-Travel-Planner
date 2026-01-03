import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, Filter, User, Heart, MessageCircle, Share2, ArrowLeft } from 'lucide-react'

export default function Community({ user }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showGroupByMenu, setShowGroupByMenu] = useState(false)
  const [showFilterMenu, setShowFilterMenu] = useState(false)
  const [showSortByMenu, setShowSortByMenu] = useState(false)
  const [selectedGroupBy, setSelectedGroupBy] = useState('None')
  const [selectedFilter, setSelectedFilter] = useState('All Posts')
  const [selectedSortBy, setSelectedSortBy] = useState('Recent')
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: {
        name: 'John Traveler',
        avatar: null,
        initials: 'JT'
      },
      content: 'Just got back from an amazing paragliding experience in Switzerland! The views were absolutely breathtaking. Highly recommend this activity for adventure seekers.',
      trip: 'Swiss Alps Adventure',
      likes: 45,
      comments: 12,
      isLiked: false,
      showComments: false,
      badge: null,
      category: 'Adventure',
      date: new Date('2026-01-02')
    },
    {
      id: 2,
      author: {
        name: 'Sarah Explorer',
        avatar: null,
        initials: 'SE'
      },
      content: 'Best budget tips for traveling through Southeast Asia. Managed to spend less than ₹2500/day including accommodation!',
      trip: 'Asia Backpacking',
      likes: 89,
      comments: 34,
      isLiked: false,
      showComments: false,
      badge: null,
      category: 'Budget',
      date: new Date('2026-01-01')
    },
    {
      id: 3,
      author: {
        name: 'Mike Wanderer',
        avatar: null,
        initials: 'MW'
      },
      content: 'The street food in Bangkok is incredible! Check out these night markets for authentic Thai cuisine.',
      trip: 'Thailand Food Tour',
      likes: 67,
      comments: 23,
      isLiked: false,
      showComments: false,
      badge: null,
      category: 'Food',
      date: new Date('2025-12-30')
    },
    {
      id: 4,
      author: {
        name: 'Emma Globe',
        avatar: null,
        initials: 'EG'
      },
      content: 'Sunset at Santorini never gets old. This is my third visit and it still takes my breath away every single time.',
      trip: 'Greek Islands Tour',
      likes: 156,
      comments: 45,
      isLiked: false,
      showComments: false,
      badge: null,
      category: 'Sightseeing',
      date: new Date('2025-12-28')
    }
  ])

  // Filter and sort posts
  let displayedPosts = [...posts]

  // Apply search filter
  if (searchQuery) {
    displayedPosts = displayedPosts.filter(post =>
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.trip.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  // Apply category filter
  if (selectedFilter !== 'All Posts') {
    displayedPosts = displayedPosts.filter(post => post.category === selectedFilter)
  }

  // Apply sorting
  if (selectedSortBy === 'Most Liked') {
    displayedPosts = displayedPosts.sort((a, b) => b.likes - a.likes)
  } else if (selectedSortBy === 'Most Commented') {
    displayedPosts = displayedPosts.sort((a, b) => b.comments - a.comments)
  } else if (selectedSortBy === 'Oldest') {
    displayedPosts = displayedPosts.sort((a, b) => a.date - b.date)
  } else {
    displayedPosts = displayedPosts.sort((a, b) => b.date - a.date)
  }

  // Group by logic
  let groupedPosts = {}
  if (selectedGroupBy === 'Category') {
    displayedPosts.forEach(post => {
      if (!groupedPosts[post.category]) {
        groupedPosts[post.category] = []
      }
      groupedPosts[post.category].push(post)
    })
  } else if (selectedGroupBy === 'Author') {
    displayedPosts.forEach(post => {
      if (!groupedPosts[post.author.name]) {
        groupedPosts[post.author.name] = []
      }
      groupedPosts[post.author.name].push(post)
    })
  } else {
    groupedPosts['All'] = displayedPosts
  }

  const handleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        }
      }
      return post
    }))
  }

  const handleComment = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          showComments: !post.showComments
        }
      }
      return post
    }))
  }

  const handleShare = (postId) => {
    const post = posts.find(p => p.id === postId)
    const shareText = `Check out this post from ${post.author.name}: ${post.content}`
    
    if (navigator.share) {
      navigator.share({
        title: post.trip,
        text: shareText,
        url: window.location.href
      }).catch(() => {
        navigator.clipboard.writeText(shareText)
        alert('Post link copied to clipboard!')
      })
    } else {
      navigator.clipboard.writeText(shareText)
      alert('Post content copied to clipboard!')
    }
  }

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
        <div className="mb-8">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bar ......"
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
                  {['None', 'Category', 'Author'].map(option => (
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
                  {['All Posts', 'Adventure', 'Budget', 'Food', 'Sightseeing'].map(option => (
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
                <div className="absolute top-full mt-2 bg-gray-800 border-2 border-gray-600 rounded-lg p-2 min-w-[200px] z-10">
                  {['Recent', 'Oldest', 'Most Liked', 'Most Commented'].map(option => (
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

        <div className="space-y-6">
          {Object.keys(groupedPosts).map(groupKey => (
            <div key={groupKey}>
              {selectedGroupBy !== 'None' && (
                <h2 className="text-xl font-bold text-white mb-4 mt-6">{groupKey}</h2>
              )}
              {groupedPosts[groupKey].map(post => (
                <div key={post.id} className="flex gap-4 mb-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gray-700 border-2 border-gray-600 flex items-center justify-center text-white font-bold">
                      {post.author.initials}
                    </div>
                  </div>

                  <div className="flex-1 relative">
                    <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-6 hover:border-gray-600 transition">
                      <div className="mb-3">
                        <h3 className="text-white font-bold text-lg">{post.author.name}</h3>
                        <p className="text-gray-400 text-sm">{post.trip}</p>
                      </div>

                      <p className="text-gray-300 mb-4">{post.content}</p>

                      <div className="flex items-center gap-6 text-gray-400">
                        <button 
                          onClick={() => handleLike(post.id)}
                          className={`flex items-center gap-2 transition ${
                            post.isLiked ? 'text-pink-500' : 'hover:text-pink-500'
                          }`}
                        >
                          <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-pink-500' : ''}`} />
                          <span className="text-sm">{post.likes}</span>
                        </button>
                        <button 
                          onClick={() => handleComment(post.id)}
                          className={`flex items-center gap-2 transition ${
                            post.showComments ? 'text-blue-500' : 'hover:text-blue-500'
                          }`}
                        >
                          <MessageCircle className="w-5 h-5" />
                          <span className="text-sm">{post.comments}</span>
                        </button>
                        <button 
                          onClick={() => handleShare(post.id)}
                          className="flex items-center gap-2 hover:text-green-500 transition"
                        >
                          <Share2 className="w-5 h-5" />
                          <span className="text-sm">Share</span>
                        </button>
                      </div>

                      {post.showComments && (
                        <div className="mt-4 pt-4 border-t border-gray-700">
                          <p className="text-gray-400 text-sm">Comments section...</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
