
# BharatYatra - India Travel Website

Professional frontend travel website built with **React + Vite + TypeScript + Tailwind CSS**.

Netlify pe deploy karne ke liye ready — koi backend ya database ki zaroorat nahi.

## Features

- 10+ Indian destinations with images
- 15+ hotels (3, 4, 5 star) with GST pricing
- Hotel booking flow (frontend demo)
- Search & filters
- Fully responsive design

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- React Router

## Local Development

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
cd client
npm run build
```

Output: `client/dist/`

---

## Netlify Deploy (Step by Step)

### Method 1: GitHub se (Recommended)

1. GitHub pe naya repo banao
2. Is project ko push karo
3. [netlify.com](https://netlify.com) pe login karo
4. **Add new site** → **Import an existing project** → GitHub repo select karo
5. Build settings (auto-detect honge `netlify.toml` se):

| Setting | Value |
|---------|-------|
| Base directory | `client` |
| Build command | `npm run build` |
| Publish directory | `client/dist` |

6. **Deploy site** click karo — 2-3 minute mein live!

### Method 2: Drag & Drop

```bash
cd client
npm install
npm run build
```

Phir [app.netlify.com/drop](https://app.netlify.com/drop) pe `client/dist` folder drag karo.

---

## Project Structure

```
client/
├── src/
│   ├── components/   # UI components
│   ├── data/         # Destinations & hotels data
│   ├── pages/        # Route pages
│   ├── types/        # TypeScript types
│   └── utils/        # GST pricing helpers
├── public/
├── index.html
└── vite.config.ts
```

## License

MIT
