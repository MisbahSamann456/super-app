# ⚡ Super App

A multi-feature React dashboard combining weather, news, notes, timer, and movie discovery.

## 🔗 Live Demo
[Click here to view the app](https://gleaming-sprinkles-39ba18.netlify.app)

## 🛠 Tech Stack
- React.js (Vite)
- React Router DOM v6
- Zustand (State Management)
- Tailwind CSS
- OpenWeatherMap API
- NewsAPI
- OMDB API

## ✨ Features
- 🔐 User Registration & Login with validation
- 🎯 Category selection (min 3 required)
- 🌤 Live weather updates by city
- 📰 Auto-rotating news headlines (every 2 seconds)
- ⏱ Countdown timer with pause/resume/reset
- 📝 Notes with localStorage persistence
- 🎬 Movie discovery by category
- 🎥 Movie detail modal with full info
- 🚪 Logout functionality

## 📁 Project Structure
\`\`\`
super-app/
├── src/
│   ├── components/    # Atomic UI blocks (WeatherWidget, NewsWidget, TimerWidget, NotesWidget, MovieCard, MovieModal, CategoryCard, RegistrationForm)
│   ├── pages/         # View coordinators (Register, Categories, Dashboard, Movies)
│   ├── services/      # API abstractions (weatherApi, newsApi, movieApi)
│   ├── store/         # Zustand global store (useStore)
│   └── routes/        # Protected routing (AppRoutes)
\`\`\`

## 🚀 Setup Instructions
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/super-app.git
cd super-app
npm install
npm run dev
\`\`\`

## 🔑 APIs Used
- **OpenWeatherMap API** — Live weather data (temperature, humidity, pressure, wind)
- **NewsAPI** — Real-time headlines with auto-rotation
- **OMDB API** — Movie discovery & detailed info modal

## 📱 Screens
1. **Registration Screen** — Split-pane layout with validation
2. **Category Selection** — Interactive grid with min 3 selection
3. **Dashboard** — 5 modular widgets in responsive grid
4. **Movies** — Horizontal scroll by category with detail modal