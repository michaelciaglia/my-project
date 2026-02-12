# My Project

A **minimal financial analysis dashboard** built with React, Vite, and Tailwind CSS.

## About

My Project is designed for personal financial management with a clean, minimal aesthetic and warm color scheme. The focus is on clarity, performance, and user experience.

**Target Audience:** Personal financial analysis  
**Style:** Minimal, clean design with lots of whitespace  
**Colors:** Warm palette (reds, oranges, yellows)

## Features

- 🌓 **Dark/Light Mode Toggle** - Seamless theme switching with localStorage persistence
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⚡ **Lightning Fast** - Built with Vite for instant load times
- 🎨 **Minimal Design** - Clean, intentional UI with warm color scheme
- 🔤 **Professional Typography** - Google Fonts (Inter + Merriweather) with clear hierarchy
- ♿ **Accessible** - Semantic HTML5 and ARIA labels
- 🎯 **SEO Optimized** - Meta tags, Open Graph, and semantic markup

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Fonts:** Google Fonts (Inter, Merriweather)
- **Package Manager:** npm

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── FeaturesSection.tsx
│   ├── Dashboard.tsx
│   ├── AboutSection.tsx
│   ├── CTASection.tsx
│   ├── Card.tsx
│   ├── StatCard.tsx
│   ├── ThemeToggle.tsx
│   └── Footer.tsx
├── context/            # React Context for global state
│   └── ThemeContext.tsx
├── App.tsx            # Main app component
├── main.tsx           # Entry point
└── index.css          # Global styles and Tailwind imports
```

## Getting Started

### Prerequisites

- **Node.js** 16.0.0 or higher
- **npm** 7.0.0 or higher

### Installation

1. **Clone or extract the project**
   ```bash
   cd c:\Users\Mic\my-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   The app will open automatically at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Design Details

### Color Scheme

**Warm Palette:**
- Primary: `#f0a080` (warm-500)
- Dark: `#c84010` (warm-800)

**Neutral Palette:**
- Light background: `#fdf8f6` (neutral-50)
- Dark background: `#2a241f` (neutral-900)

### Typography

- **Headings:** Merriweather (serif) - for elegance and clarity
- **Body:** Inter (sans-serif) - for readability

### Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

## Component Overview

### Core Components

- **Navbar** - Sticky navigation with theme toggle
- **HeroSection** - Main landing section with CTAs
- **FeaturesSection** - Three-column feature showcase
- **Dashboard** - Financial metrics and chart preview
- **AboutSection** - Project philosophy and tech stack
- **CTASection** - Call-to-action
- **Footer** - Site footer with links

### Reusable Components

- **Card** - General-purpose card component
- **StatCard** - Statistics display with trend indicators
- **ThemeToggle** - Dark/light mode switcher

## Theme System

The app includes a custom theme context that:
- Persists user preference to localStorage
- Respects system color scheme preference on first visit
- Provides smooth transitions between modes
- Uses CSS classes for dark mode (`dark` class on HTML element)

## Performance Optimizations

- Vite for fast HMR (Hot Module Replacement)
- Minimal CSS with Tailwind's purging
- Semantic HTML5 structure
- Optimized images and assets
- Smooth scroll behavior and CSS transitions

## SEO

- Meta description tag
- Open Graph tags for social sharing
- Semantic HTML5 structure (header, nav, main, footer, section)
- Proper heading hierarchy (h1 → h2 → h3)
- Mobile-friendly viewport settings

## Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Proper color contrast ratios
- Keyboard-navigable components
- Focus visible states

## Customization

### Colors

Edit `tailwind.config.js` to modify the color scheme:

```javascript
colors: {
  warm: {
    // Modify warm colors here
  },
  neutral: {
    // Modify neutral colors here
  }
}
```

### Fonts

Change fonts in `index.html` and `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['YourFont', 'fallback'],
  serif: ['YourFont', 'fallback']
}
```

### Content

Edit component files in `src/components/` to modify text, layout, and structure.

## Development Tips

- Use `npm run dev` for development with hot reload
- Check console for TypeScript errors
- Test dark mode by clicking the theme toggle
- Test responsiveness using browser DevTools device emulation
- All components are in `src/components/` for easy modification

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2026 My Project. All rights reserved.

## Next Steps

To build upon this project:

1. Replace placeholder content with real financial data
2. Add chart libraries (Chart.js, Recharts) for data visualization
3. Connect to a backend API for real data
4. Add authentication and user accounts
5. Implement actual financial calculations
6. Add more interactive features and dashboards

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
