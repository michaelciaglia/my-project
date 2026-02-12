# My Project - Copilot Instructions

This is a React + Vite web application for financial analysis with a minimal design aesthetic and warm color scheme.

## Project Overview

- **Name:** My Project
- **Type:** Financial Analysis Web App
- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Development Server:** npm run dev (port 5173)

## Project Setup

The project has been scaffolded with:
- Full React + TypeScript configuration
- Tailwind CSS with custom warm color palette
- Dark/light theme toggle with context management
- Fully responsive component structure
- Professional typography (Google Fonts)
- Semantic HTML5 and SEO optimization

## Key Features

✅ Dark/Light mode toggle with persistent storage  
✅ Fully responsive design (mobile, tablet, desktop)  
✅ Minimal aesthetic with clean typography  
✅ Warm color scheme (reds, oranges, yellows)  
✅ Smooth animations and transitions  
✅ Modular component architecture  
✅ SEO optimized with meta tags  
✅ Accessibility best practices  

## File Structure

```
src/
├── components/       - Reusable React components
├── context/         - React Context (ThemeContext)
├── App.tsx          - Main application component
├── main.tsx         - Entry point
└── index.css        - Global styles

Config Files:
├── vite.config.ts   - Vite configuration
├── tailwind.config.js - Tailwind theme customization
├── tsconfig.json    - TypeScript configuration
├── package.json     - Dependencies and scripts
```

## Getting Started

### 1. Install Node.js
Ensure Node.js 16+ and npm 7+ are installed on your system.

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Opens at: http://localhost:5173

### 4. Build for Production
```bash
npm run build
```

## Component Hierarchy

- **App** (Main wrapper with ThemeProvider)
  - Navbar (with ThemeToggle)
  - HeroSection
  - FeaturesSection (with Card components)
  - Dashboard (with StatCard components)
  - AboutSection
  - CTASection
  - Footer

## Customization Guide

### Colors
Edit `tailwind.config.js`:
- `warm.*` colors for primary accent
- `neutral.*` colors for background/text

### Typography
Edit `tailwind.config.js`:
- `fontFamily.sans` - Body text (Inter)
- `fontFamily.serif` - Headings (Merriweather)

### Content
Edit component files in `src/components/`:
- Modify text, layout, and structure as needed
- All components are self-contained and reusable

### Responsive Design
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px
- Breakpoints defined using Tailwind's sm:, md:, lg: prefixes

## Development Workflow

1. **Development**: Run `npm run dev` for hot reload
2. **Edit Components**: Modify files in `src/components/` and `src/context/`
3. **Test Responsiveness**: Use browser DevTools (F12)
4. **Test Dark Mode**: Click theme toggle button
5. **Build**: Run `npm run build` when ready for production

## Performance & Optimization

- Vite provides instant HMR (Hot Module Replacement)
- Tailwind CSS purges unused styles automatically
- Semantic HTML5 for better SEO
- Optimized images and assets
- CSS transitions for smooth interactions

## SEO & Metadata

- Meta description in `index.html`
- Open Graph tags for social sharing
- Mobile-friendly viewport
- Semantic HTML5 structure
- Proper heading hierarchy

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Troubleshooting

**Port 5173 already in use?**
- Vite will automatically use the next available port

**Dark mode not persisting?**
- Check localStorage in browser DevTools
- Verify ThemeContext is wrapping the app

**Styles not updating?**
- Restart dev server: Kill and run `npm run dev` again
- Check Tailwind config syntax

## Next Steps

To extend this project:
1. Replace placeholder financial data with real data
2. Add chart library (Recharts, Chart.js) for visualizations
3. Connect to backend API
4. Add form components for data input
5. Implement authentication
6. Add more pages/sections as needed

## Important Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm install      # Install dependencies
npm update       # Update dependencies
```

---

**Built with React, Vite, and Tailwind CSS**
