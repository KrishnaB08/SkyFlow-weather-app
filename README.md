# Weather Application (Premium)

A full-stack, premium Weather Application built with React (Vite + Tailwind CSS) and Node.js (Express + MongoDB).

## Features
- **Current Weather & Forecasts**: Hourly and daily weather forecasts with UV, Air Quality Index (AQI), wind speed, direction, sunrise/sunset, and pressure details.
- **Dynamic Backgrounds**: Responsive, premium SVG-based animated weather backgrounds matching current weather conditions.
- **Historical Analysis & Trends**: Interactive charts showing temperature, humidity, and wind trend lines using Recharts.
- **Weather Map**: Interactive Leaflet maps displaying overlays like precipitation, wind, and temperature layers.
- **Voice Search**: Hands-free city searching using the Web Speech API.
- **User Accounts**: JWT-authenticated login, registration, settings, favorite cities list, and dashboard usage analytics.
- **Rich Theme System**: Premium dark/light themes with smooth glassmorphism containers.

## Project Structure
```
weather-app/
├── frontend/     # React (Vite, Tailwind, Recharts, Leaflet, Axios)
└── backend/      # Node.js (Express, MongoDB, JWT, bcrypt, OpenWeather API)
```

## Getting Started

### Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in a `.env` file (see `.env.example`).
4. Run in development mode:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in a `.env` file (see `.env.example`).
4. Run in development mode:
   ```bash
   npm run dev
   ```

## License
MIT
