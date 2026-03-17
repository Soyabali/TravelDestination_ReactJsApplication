# Quick Start Guide - Travel Destination Website

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will run at `http://localhost:5173/`

## Project Structure at a Glance

```
src/
├── components/    → Reusable UI parts (Header, Footer, Card, etc.)
├── pages/         → Full page components (Home, Destinations, About, Contact)
├── data/          → Mock destination data
├── styles/        → CSS files (one per component + global)
└── App.jsx        → Main component with page routing
```

## Key Features

✅ **Responsive Design** - Desktop, Tablet, Mobile friendly  
✅ **Reusable Components** - Button, Card, Hero, Header, Footer  
✅ **4 Pages** - Home, Destinations, About, Contact  
✅ **Mock Data** - 8 sample destinations with images  
✅ **Contact Form** - Functional form with validation  
✅ **No Backend** - Pure frontend, ready for API integration  

## Navigation

- **Home** - Hero section + 3 featured destinations + features grid
- **Destinations** - All 8 destinations in responsive grid
- **About** - Mission, values, and travel importance sections
- **Contact** - Contact info + working form

## Customization Tips

### Add a destination
Edit `src/data/destinations.js` and add a new object to the array.

### Change colors
Edit `src/styles/global.css` CSS variables at the top:
```css
:root {
  --primary-color: #2563eb;      /* blue */
  --secondary-color: #1e40af;    /* dark blue */
  --accent-color: #f97316;       /* orange */
}
```

### Add a new page
1. Create `src/pages/YourPage.jsx`
2. Import in `App.jsx`
3. Add to `renderPage()` switch statement
4. Add button in Header navigation

## Build & Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The `dist/` folder contains production-ready files.

## File Descriptions

| File | Purpose |
|------|---------|
| `App.jsx` | Main app with page routing and state |
| `components/Header.jsx` | Navigation with mobile menu |
| `components/Footer.jsx` | Site footer |
| `components/DestinationCard.jsx` | Reusable card for destinations |
| `pages/Home.jsx` | Landing page |
| `pages/Destinations.jsx` | All destinations listing |
| `pages/About.jsx` | About us page |
| `pages/Contact.jsx` | Contact form page |
| `data/destinations.js` | Mock destination data |
| `styles/global.css` | Global utilities & responsive rules |

## Responsive Breakpoints

- **Desktop**: 1200px+ (full 3-4 column layouts)
- **Tablet**: 768px - 1199px (2-3 columns)
- **Mobile**: < 768px (1 column, stacked layout)

## Next Steps

- Integrate with a backend API
- Add React Router for better page navigation
- Add database for dynamic content
- Deploy to Vercel, Netlify, or GitHub Pages
- Add search/filter functionality
- Implement booking system

---

**Tip**: The project uses no external UI libraries - everything is built with vanilla CSS and React!
