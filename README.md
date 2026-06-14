# BharatYatra - India Travel & Hotel Booking Website

A professional frontend travel website showcasing India's top destinations and premium hotels with transparent GST-inclusive pricing.

## Features

- **10+ Indian Destinations** - Goa, Jaipur, Manali, Kerala, Agra, Rishikesh, Darjeeling, Andaman, Varanasi, Ladakh
- **15+ Premium Hotels** - 3, 4 & 5-star hotels with detailed info
- **Star Ratings & Benefits** - Full amenity lists and guest benefits
- **GST Pricing** - Transparent per-night pricing with 12%/18% GST breakdown
- **Booking System** - Complete booking flow with instant confirmation
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Search & Filters** - Filter by destination, star rating, and price

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- React Router
- Lucide Icons

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Netlify

### Option 1: Drag & Drop
1. Run `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder

### Option 2: Connect GitHub
1. Push this repo to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repo
5. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click Deploy!

## Project Structure

```
src/
├── components/     # Reusable UI components
├── data/         # Destinations & hotels data
├── pages/        # Route pages
├── types/        # TypeScript interfaces
└── utils/        # Pricing & GST calculations
```

## License

MIT
