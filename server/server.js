import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// In-memory data store (in production, use a real database)
let users = []
let trips = []
let cities = [
  {
    id: 1,
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    description: 'The City of Light, famous for art, fashion, and culture',
    estimatedCost: 150,
    popularity: 95,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame']
  },
  {
    id: 2,
    name: 'Tokyo',
    country: 'Japan',
    region: 'Asia',
    description: 'A blend of traditional and modern culture',
    estimatedCost: 180,
    popularity: 92,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
    highlights: ['Shibuya Crossing', 'Tokyo Tower', 'Senso-ji Temple']
  }
]

// Routes

// Auth Routes
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body
  
  const existingUser = users.find(u => u.email === email)
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' })
  }
  
  const user = {
    id: users.length + 1,
    name,
    email,
    currency: 'USD',
    language: 'en'
  }
  
  users.push({ ...user, password })
  
  res.status(201).json({ user, token: 'demo-token-' + user.id })
})

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  
  const user = users.find(u => u.email === email && u.password === password)
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }
  
  const { password: _, ...userWithoutPassword } = user
  res.json({ user: userWithoutPassword, token: 'demo-token-' + user.id })
})

// Trip Routes
app.get('/api/trips', (req, res) => {
  res.json(trips)
})

app.post('/api/trips', (req, res) => {
  const trip = {
    id: trips.length + 1,
    ...req.body,
    createdAt: new Date().toISOString()
  }
  trips.push(trip)
  res.status(201).json(trip)
})

app.get('/api/trips/:id', (req, res) => {
  const trip = trips.find(t => t.id === parseInt(req.params.id))
  if (!trip) {
    return res.status(404).json({ message: 'Trip not found' })
  }
  res.json(trip)
})

app.put('/api/trips/:id', (req, res) => {
  const index = trips.findIndex(t => t.id === parseInt(req.params.id))
  if (index === -1) {
    return res.status(404).json({ message: 'Trip not found' })
  }
  trips[index] = { ...trips[index], ...req.body }
  res.json(trips[index])
})

app.delete('/api/trips/:id', (req, res) => {
  trips = trips.filter(t => t.id !== parseInt(req.params.id))
  res.status(204).send()
})

// City Routes
app.get('/api/cities', (req, res) => {
  const { region, search } = req.query
  let filtered = cities
  
  if (region && region !== 'all') {
    filtered = filtered.filter(c => c.region === region)
  }
  
  if (search) {
    filtered = filtered.filter(c => 
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.country.toLowerCase().includes(search.toLowerCase())
    )
  }
  
  res.json(filtered)
})

app.get('/api/cities/:id', (req, res) => {
  const city = cities.find(c => c.id === parseInt(req.params.id))
  if (!city) {
    return res.status(404).json({ message: 'City not found' })
  }
  res.json(city)
})

// User Profile Routes
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id))
  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }
  const { password: _, ...userWithoutPassword } = user
  res.json(userWithoutPassword)
})

app.put('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id))
  if (index === -1) {
    return res.status(404).json({ message: 'User not found' })
  }
  const { password, ...updates } = req.body
  users[index] = { ...users[index], ...updates }
  const { password: _, ...userWithoutPassword } = users[index]
  res.json(userWithoutPassword)
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'GlobeTrotter API is running' })
})

app.listen(PORT, () => {
  console.log(`🌍 GlobeTrotter server running on http://localhost:${PORT}`)
})
