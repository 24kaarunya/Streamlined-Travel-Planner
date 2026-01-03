# GlobeTrotter - Travel Planning Web App

A comprehensive, modular travel planning platform that helps users plan, manage, and share their travel itineraries.

## 🌟 Features

### Module 1: Authentication & User Management
- Secure login and registration
- Protected routes and user sessions
- Personalized user experience

### Module 2: Dashboard / Home
- Overview of all trips
- Quick statistics (trips, budget, destinations)
- Quick action buttons for common tasks

### Module 3: Trip Creation & Management
- Create new trips with dates and budgets
- Edit and manage existing trips
- Track trip status (planning, upcoming, completed)

### Module 4: Itinerary Builder
- Add multiple cities to trips
- Day-by-day itinerary planning
- Activity scheduling with times and costs

### Module 5: City Discovery & Search
- Browse popular destinations
- Filter by region and budget
- Detailed city information with cost estimates

### Module 6: Activity Management
- Add activities to specific days
- Track activity costs and times
- Organize activities by day

### Module 7: Budget & Cost Estimation
- Track expenses by category
- Visual budget breakdown with charts
- Over-budget alerts
- Category-wise spending analysis

### Module 8: Itinerary Visualization
- Timeline view of trips
- Day-by-day activity display
- Visual budget progress bars

### Module 9: Sharing & Collaboration
- Share trips publicly
- Read-only public trip views
- Copy trips for reuse

### Module 10: User Profile & Preferences
- Customize currency and language
- Save favorite destinations
- View travel statistics

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install all dependencies:
```bash
npm run install:all
```

2. Start the development servers:
```bash
npm run dev
```

This will start:
- Frontend on http://localhost:3000
- Backend API on http://localhost:5000

### Individual Commands

Start frontend only:
```bash
cd client
npm run dev
```

Start backend only:
```bash
cd server
npm run dev
```

## 🏗️ Tech Stack

### Frontend
- React 18
- React Router for navigation
- Tailwind CSS for styling
- Lucide React for icons
- Recharts for data visualization
- Vite for build tooling

### Backend
- Node.js
- Express.js
- In-memory data store (demo mode)

## 📁 Project Structure

```
project2/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── public/
│   └── package.json
├── server/                # Backend API
│   ├── server.js          # Express server
│   ├── .env               # Environment variables
│   └── package.json
└── package.json           # Root package.json
```

## 🎨 Design Features

- Modern gradient backgrounds
- Responsive design for all devices
- Smooth transitions and animations
- Intuitive user interface
- Beautiful card-based layouts
- Custom color scheme with primary and accent colors

## 🔐 Demo Mode

The application currently runs in demo mode with:
- Mock authentication (any email/password works)
- In-memory data storage
- Pre-populated sample data

## 📝 Future Enhancements

- Real database integration (PostgreSQL/MongoDB)
- JWT-based authentication
- Real-time collaboration features
- Mobile app version
- AI-powered trip recommendations
- Integration with booking platforms
- Weather API integration
- Currency conversion API
- Multi-language support

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your needs!

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Author

Built with ❤️ using React, Tailwind CSS, and Express.js
