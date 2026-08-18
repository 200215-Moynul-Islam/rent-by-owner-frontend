# Rent by Owner Frontend

A React + Vite frontend for searching rental destinations, with an interactive map for nearby and area-based search. Consumes the [rent-by-owner-api](https://github.com/200215-Moynul-Islam/rent-by-owner-api).

## Tech Stack

- **React 19** + **Vite**
- **React Leaflet** / **Leaflet** for the interactive map
- **lucide-react** for icons
- ESLint for linting

## Features

- **Text search** with debounced autocomplete suggestions
- **Nearby search** — click a point on the map to find destinations within a selectable radius
- **Area search** — drag-select a bounding box on the map (capped at 50 km × 50 km)
- Destination result cards showing city, country, and population

## Getting Started

```bash
git clone https://github.com/200215-Moynul-Islam/rent-by-owner-frontend.git
cd rent-by-owner-frontend
npm install
```

Set the API base URL in a `.env` file:

```
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

Then run the dev server:

```bash
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
  api/            # API client (destination.service.js)
  components/
    DestinationCard/
    Header/
    MapView/       # Leaflet map, nearby-click and bounds-drag interactions
    SearchBar/      # Search input with autocomplete
    SearchResults/
  config/          # Reads VITE_API_BASE_URL
  pages/
    Home/           # Main page: search panel + map panel
```

## Backend

This app expects the [rent-by-owner-api](https://github.com/200215-Moynul-Islam/rent-by-owner-api) to be running and reachable at `VITE_API_BASE_URL`, exposing `/destinations/search`, `/destinations/autocomplete`, `/destinations/nearby`, and `/destinations/within-bounds`.