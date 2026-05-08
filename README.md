# Movieflix

A cinematic Movie & TV Show Tracker built with React, Vite, Tailwind CSS, React Router DOM, Context API, and TMDB API.

## Features

- Home landing page with trending movies and popular TV shows
- Responsive header with search functionality
- Movie and TV show listing pages with pagination
- Detail pages for movies and TV shows
- Watchlist using global context with localStorage persistence
- Mock authentication with protected watchlist route
- Toast notifications and loading states
- Modern dark, cinematic interface

## Getting Started

1. Clone the repository
2. Install dependencies

```bash
npm install
```

3. Copy the environment example

```bash
copy .env.example .env
```

4. Add your TMDB API key to `.env`

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

5. Start the development server

```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Start local development server
- `npm run build` - Build production assets
- `npm run preview` - Preview production build locally

## Authentication

- Username: `admin`
- Password: `password123`

## Notes

This project uses Tailwind CSS styling only and a clean component-based architecture with custom hooks and context for state management.
