# GlobeTrotter - AI Agent Instructions

## Architecture Overview

**GlobeTrotter** is a modular travel planning web app with a monorepo structure:
- **Client**: React 18 + Vite, Tailwind CSS, deployed on port 3000
- **Server**: Express REST API with in-memory storage (no database), port 5000
- **State Management**: React `useState` hooks - NO global state library (Redux, Context, etc.)
- **Authentication**: Simple token-based (demo tokens like `demo-token-1`), stored in component state, NOT in localStorage

### Key Design Decisions
- **No Database**: All data stored in-memory arrays (`users`, `trips`, `cities`) in [server/server.js](server/server.js) - data resets on server restart
- **Client-Side State**: Each page component manages its own state independently (see [Dashboard.jsx](client/src/pages/Dashboard.jsx) with local trips array)
- **Protected Routes**: Implemented via `ProtectedRoute` wrapper in [App.jsx](client/src/App.jsx) that checks user state prop

## Development Workflow

### Starting the Application
```bash
# From root - starts both client and server concurrently
npm run dev

# Individual starts (if needed)
cd client && npm run dev  # Vite dev server on :3000
cd server && npm run dev  # Express with --watch on :5000
```

### First-Time Setup
```bash
npm run install:all  # Installs deps in root, client/, and server/
```

### Build Process
```bash
cd client && npm run build  # Vite builds to dist/
```

## Code Conventions

### Component Structure
- **Pages**: Full-page components in [client/src/pages/](client/src/pages/) - each is self-contained with own state
- **Layout**: Shared [Navbar.jsx](client/src/components/Navbar.jsx) receives user prop and handles logout
- **Styling**: Tailwind utility classes + custom classes from [index.css](client/src/index.css):
  - `.btn-primary`, `.btn-secondary`: Standard button styles with gradients
  - `.card`: White rounded cards with hover shadows
  - `.gradient-bg`: Primary-to-accent gradient background
  - `.input-field`: Standardized form inputs

### Color System (Tailwind Extended Palette)
```javascript
// From tailwind.config.js
primary: { 50-900 } // Blues (#0ea5e9 at 500)
accent: { 50-900 }  // Purples/Pinks (#d946ef at 500)
```
Use `from-primary-600 to-accent-600` for gradient text/backgrounds.

### Routing Patterns
```jsx
// Public routes: /, /auth, /shared/:id
// Protected routes: /dashboard, /trip/:id, /discover, /budget/:id, /profile
// Protection via ProtectedRoute wrapper checking user prop
```

### API Endpoints (server.js)
```
POST   /api/auth/register, /api/auth/login
GET    /api/trips, /api/trips/:id
POST   /api/trips
PUT    /api/trips/:id
DELETE /api/trips/:id
GET    /api/cities?region=&search=
GET    /api/users/:id
PUT    /api/users/:id
```
**Note**: No `/api/activities` endpoints exist yet - activities are stored within trip objects.

## Common Patterns

### User Prop Threading
User object flows from App → page components as prop:
```jsx
<Dashboard user={user} /> // user = { id, name, email, currency, language }
```
Pass `setUser` callback for login/register pages to update App state.

### Data Structure Examples
```javascript
// Trip object
{
  id: 1,
  title: 'European Adventure',
  destinations: ['Paris', 'Rome'],
  startDate: '2026-06-15',
  endDate: '2026-06-30',
  budget: 5000,
  spent: 3200,
  status: 'planning' | 'upcoming' | 'completed',
  image: 'https://...'
}

// City object (in server.js cities array)
{
  id: 1,
  name: 'Paris',
  country: 'France',
  region: 'Europe',
  estimatedCost: 150,
  popularity: 95,
  highlights: ['Eiffel Tower', ...]
}
```

### Icon Usage
Use `lucide-react` for all icons:
```jsx
import { Calendar, MapPin, DollarSign } from 'lucide-react'
<Calendar className="w-5 h-5" />
```

## Module Reference

### Implemented Features
1. **Auth & Sessions** ([Login.jsx](client/src/pages/Login.jsx), [Register.jsx](client/src/pages/Register.jsx))
2. **Dashboard** ([Dashboard.jsx](client/src/pages/Dashboard.jsx)) - Shows trip cards, stats, create modal
3. **Trip Management** ([TripPlanner.jsx](client/src/pages/TripPlanner.jsx))
4. **City Discovery** ([CityDiscovery.jsx](client/src/pages/CityDiscovery.jsx))
5. **Budget Tracking** ([BudgetPlanner.jsx](client/src/pages/BudgetPlanner.jsx))
6. **Public Sharing** ([PublicTrip.jsx](client/src/pages/PublicTrip.jsx))
7. **User Profile** ([Profile.jsx](client/src/pages/Profile.jsx))

### When Adding Features
- **New pages**: Add to `client/src/pages/`, import in [App.jsx](client/src/App.jsx), add route
- **API calls**: NO fetch utility - inline `fetch()` in components (no API_URL constant exists)
- **Forms**: Use `.input-field` class and controlled inputs with local state
- **Charts**: Use `recharts` library (already installed)
- **Date handling**: Use `date-fns` (already installed)

## Testing & Debugging

**No test framework configured** - manual testing only.

To verify server is running:
```bash
curl http://localhost:5000/api/health
# Should return: {"status":"OK","message":"GlobeTrotter API is running"}
```

Check console for:
- Client: `http://localhost:3000` in browser
- Server: Terminal shows `🌍 GlobeTrotter server running on http://localhost:5000`

## Important Gotchas

1. **No persistence**: Server data resets on restart - this is intentional for demo
2. **No CORS issues**: CORS enabled for all origins in server.js
3. **User state location**: In App.jsx state ONLY - not in localStorage or context
4. **CSS conflicts**: Avoid inline Tailwind conflicts with `.card` or `.btn-primary` classes
5. **Module structure**: 10 modules documented in README - not all fully implemented yet
6. **No TypeScript**: Pure JavaScript - use JSX for components
7. **Vite config**: Custom port config not set - uses Vite defaults (usually 5173, but shown as 3000 in docs)
