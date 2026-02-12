# Quick Start Guide

## Installation & Setup

### Step 1: Install Node.js & npm
Make sure you have **Node.js 16+** and **npm 7+** installed:

```bash
node --version  # Check if Node.js is installed
npm --version   # Check npm version
```

If not installed, download from: https://nodejs.org/

### Step 2: Install Dependencies
```bash
npm install
```

This installs all required packages:
- React 18
- Vite
- Tailwind CSS
- TypeScript

### Step 3: Start Development Server
```bash
npm run dev
```

The app opens automatically at **http://localhost:5173**

### Step 4: Start Building!
- Edit files in `src/components/` to modify content
- Changes hot-reload instantly
- Test dark mode with the theme toggle button

## Available Commands

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Create optimized production build
npm run preview  # Preview production build locally
```

## Key Features Already Included

✅ **Dark/Light Mode** - Toggle in navbar  
✅ **Responsive Design** - Mobile, tablet, desktop  
✅ **Minimal Aesthetic** - Clean, warm colors  
✅ **Professional Typography** - Google Fonts (Inter + Merriweather)  
✅ **SEO Optimized** - Meta tags, semantic HTML  
✅ **Accessibility** - ARIA labels, semantic structure  
✅ **Performance** - Vite for instant HMR  

## Component Structure

All reusable components are in `src/components/`:
- `Navbar.tsx` - Navigation with theme toggle
- `HeroSection.tsx` - Main landing section
- `FeaturesSection.tsx` - Feature showcase
- `Dashboard.tsx` - Financial metrics preview
- `Card.tsx` - Reusable card component
- `ThemeToggle.tsx` - Dark/light mode button
- And more...

## Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  warm: { /* Your colors */ },
  neutral: { /* Your colors */ }
}
```

### Change Fonts
Edit `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['YourFont'],
  serif: ['YourFont']
}
```

### Change Content
Edit component files in `src/components/`

## Troubleshooting

**Port 5173 in use?**
- Vite automatically uses next available port

**Dark mode not working?**
- Check browser DevTools > Application > localStorage
- Clear localStorage and refresh

**Styles not updating?**
- Kill server and run `npm run dev` again

## Next Steps

1. Replace placeholder content with real data
2. Add chart libraries (Recharts, Chart.js)
3. Connect to backend API
4. Add more pages and features
5. Deploy to hosting (Vercel, Netlify, GitHub Pages)

---

**Happy coding! 🚀**
